import { sendGradePricingEmail } from "@/lib/email/service";

const wiseBaseUrl = process.env.WISELMS_API_HOST;
const wiseInstituteId = process.env.WISELMS_INSTITUTE_ID;
const wiseAuthentication = process.env.WISE_AUTHENTICATION;
const wiseApiKey = process.env.WISELMS_API_KEY;
const wiseNamespace = process.env.WISELMS_NAMESPACE;
const wiseUserAgent = process.env.WISELMS_USER_AGENT;

interface ParentData {
  name: string;
  email: string;
  phoneNumber: string;
}

interface StudentData {
  name: string;
  yearLevel: string;
  hasPublicSpeakingExperience: string;
  improvementGoal: string;
}

export async function POST(request: Request) {
  try {
    const vendorUserId = crypto.randomUUID();

    const {
      student,
      parent,
    }: {
      student: StudentData;
      parent: ParentData;
    } = await request.json();

    if (!student.name?.trim()) {
      return Response.json(
        { message: "Student name is required" },
        { status: 400 }
      );
    }

    if (student.name.trim().length > 30) {
      return Response.json(
        { message: "Student name must be 30 characters or less" },
        { status: 400 }
      );
    }

    if (!student.yearLevel) {
      return Response.json(
        { message: "Student year level is required" },
        { status: 400 }
      );
    }

    if (!student.hasPublicSpeakingExperience) {
      return Response.json(
        { message: "Public speaking experience is required" },
        { status: 400 }
      );
    }

    if (!student.improvementGoal?.trim()) {
      return Response.json(
        { message: "Improvement goal is required" },
        { status: 400 }
      );
    }

    if (!parent.name?.trim()) {
      return Response.json(
        { message: "Parent name is required" },
        { status: 400 }
      );
    }

    if (!parent.email?.trim()) {
      return Response.json(
        { message: "Parent email is required" },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(parent.email)) {
      return Response.json(
        { message: "Parent email is invalid" },
        { status: 400 }
      );
    }

    if (!parent.phoneNumber?.trim()) {
      return Response.json(
        { message: "Parent phone number is required" },
        { status: 400 }
      );
    }

    const createStudentResponse = await fetch(
      `https://${wiseBaseUrl}/vendors/institutes/${wiseInstituteId}/users`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${wiseAuthentication}`,
          "x-api-key": `${wiseApiKey}`,
          "x-wise-namespace": `${wiseNamespace}`,
          "Content-Type": "application/json",
          "User-Agent": `${wiseUserAgent}`,
        },
        body: JSON.stringify({
          vendorUserId,
          name: student.name.trim(),
          email: parent.email.trim(),
          profile: "student",
        }),
      }
    );

    const createStudentJson = await createStudentResponse.json();

    if (!createStudentResponse.ok) {
      throw new Error(
        createStudentJson.message ||
          "Unable to create student account"
      );
    }

    const studentId = createStudentJson.data.user._id;

    const updateStudentRegistrationFieldBody = {
      answers: [
        {
          questionId: "user_name",
          answer: student.name,
        },

        {
          questionId: "o7bjzrlt",
          answer: student.yearLevel,
        },

        {
          questionId: "q54kv1ai",
          answer: student.hasPublicSpeakingExperience,
        },

        {
          questionId: "3p32ov6o",
          answer: student.improvementGoal,
        },

        {
          questionId: "z3xugv7s",
          answer: parent.name,
        },

        {
          questionId: "khfnust3",
          answer: parent.email,
        },

        {
          questionId: "auhyhiuy",
          answer: parent.phoneNumber,
        },
      ],
    };

    const updateStudentResponse = await fetch(
      `https://${wiseBaseUrl}/institutes/${wiseInstituteId}/students/${studentId}/registration`,
      {
        method: "PUT",
        headers: {
          Authorization: `Basic ${wiseAuthentication}`,
          "x-api-key": `${wiseApiKey}`,
          "x-wise-namespace": `${wiseNamespace}`,
          "Content-Type": "application/json",
          "User-Agent": `${wiseUserAgent}`,
        },
        body: JSON.stringify(updateStudentRegistrationFieldBody),
      }
    );

    if (!updateStudentResponse.ok) {
      const updateErrorJson =
        await updateStudentResponse.json();

      console.error(
        "Student created but registration update failed",
        {
          studentId,
          error: updateErrorJson,
        }
      );

      throw new Error(
        updateErrorJson.message ||
          "Unable to save registration information"
      );
    }

    try {
      await sendGradePricingEmail(
        parent.email,
        parent.name,
        student.name,
        `PS-${student.yearLevel}`
      );
    } catch (emailError) {
      console.error(
        "Public speaking email send failed:",
        emailError
      );
    }

    return Response.json(
      {
        success: true,
        message:
          "Public speaking registration completed successfully",
      },
      {
        status: 200,
      }
    );
  } catch (err) {
    console.error(
      "Public speaking registration error:",
      err
    );

    return Response.json(
      {
        success: false,
        message:
          (err as Error).message ||
          "An unexpected error occurred",
      },
      {
        status: 500,
      }
    );
  }
}