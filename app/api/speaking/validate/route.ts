const wiseBaseUrl = process.env.WISELMS_API_HOST;
const wiseInstituteId = process.env.WISELMS_INSTITUTE_ID;
const wiseAuthentication = process.env.WISE_AUTHENTICATION;
const wiseApiKey = process.env.WISELMS_API_KEY;
const wiseNamespace = process.env.WISELMS_NAMESPACE;
const wiseUserAgent = process.env.WISELMS_USER_AGENT;

interface PublicSpeakingStudent {
  name: string;
  yearLevel: string;
  hasPublicSpeakingExperience: string;
  improvementGoal: string;
}

interface WiseStudent {
  _id: string;
  name: string;
  profilePicture?: string;
  email?: string;
  phoneNumber?: string;
  uuid?: string;
  activated?: string;
  linkedDeviceCount?: number;
  joinedOn?: string;
  classrooms?: [];
  parents?: [];
}

interface GetAllStudents {
  students: WiseStudent[];
  count: number;
}

interface GetAllStudentResponse {
  status: number;
  message: string;
  data: GetAllStudents;
}

interface RegistrationDataField {
  questionText: string;
  questionId: string;
  required: boolean;
  type: string;
  answer: string;
}

interface RegistrationData {
  fields: RegistrationDataField[];
}

interface StudentReport {
  registrationData: RegistrationData;
}

interface StudentRegistrationData {
  studentReport: StudentReport;
}

interface StudentRegistrationDataResponse {
  status: number;
  message: string;
  data: StudentRegistrationData;
}

async function validateByName(
  student: PublicSpeakingStudent,
  queryString: URLSearchParams,
): Promise<void> {
  let newStudentName = queryString.get("searchTerm");

  if (!newStudentName) {
    throw new Error("Student name is required for validation");
  }

  newStudentName = newStudentName.trim().toLowerCase();

  const newStudentYearLevel = student.yearLevel;

  const getAllStudents = await fetch(
    `https://${wiseBaseUrl}/institutes/v3/${wiseInstituteId}/students?${queryString.toString()}`,
    {
      method: "GET",
      headers: {
        Authorization: `Basic ${wiseAuthentication}`,
        "x-api-key": `${wiseApiKey}`,
        "x-wise-namespace": `${wiseNamespace}`,
        "Content-Type": "application/json",
        "User-Agent": `${wiseUserAgent}`,
      },
    },
  );

  if (!getAllStudents.ok) {
    throw new Error(
      "Unable to verify student details. Please try again later or contact support if the issue persists",
    );
  }

  const response: GetAllStudentResponse = await getAllStudents.json();

  if (response.data.count === 0) {
    return;
  }

  for (const existingStudent of response.data.students) {
    const sanitizedExistingStudent =
      existingStudent.name.trim().toLowerCase();

    if (sanitizedExistingStudent !== newStudentName) {
      continue;
    }

    const getStudentRegistrationData = await fetch(
      `https://${wiseBaseUrl}/public/institutes/${wiseInstituteId}/studentReports/${existingStudent._id}`,
      {
        method: "GET",
        headers: {
          Authorization: `Basic ${wiseAuthentication}`,
          "x-api-key": `${wiseApiKey}`,
          "x-wise-namespace": `${wiseNamespace}`,
          "Content-Type": "application/json",
          "User-Agent": `${wiseUserAgent}`,
        },
      },
    );

    if (!getStudentRegistrationData.ok) {
      throw new Error(
        "Unable to verify student details. Please try again later or contact support if the issue persists",
      );
    }

    const studentRegistrationDataJson: StudentRegistrationDataResponse =
      await getStudentRegistrationData.json();

    const yearLevelField =
      studentRegistrationDataJson.data.studentReport.registrationData.fields.find(
        (field) =>
          field.questionId === "public_speaking_year_level",
      );

    if (!yearLevelField) {
      continue;
    }

    const existingYearLevel = yearLevelField.answer;

    if (existingYearLevel === newStudentYearLevel) {
      throw new Error(
        "A student with this name is already registered for this year level. If you believe this is an error, please contact us",
      );
    }
  }
}

export async function POST(request: Request) {
  try {
    const student: PublicSpeakingStudent = await request.json();

    await validateByName(
      student,
      new URLSearchParams({
        status: "ACCEPTED",
        page_size: "50",
        page_number: "1",
        searchTerm: student.name,
      }),
    );

    return Response.json(
      {
        message: "Student not registered",
      },
      {
        status: 200,
      },
    );
  } catch (err) {
    console.error(err);

    return Response.json(
      {
        message: (err as Error).message,
      },
      {
        status: 500,
      },
    );
  }
}