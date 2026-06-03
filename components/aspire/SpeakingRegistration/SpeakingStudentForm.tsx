import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { UserIcon } from "lucide-react";

interface StudentData {
  name: string;
  yearLevel: string;
  hasPublicSpeakingExperience: string;
  improvementGoal: string;
}

interface SpeakingStudentFormProps {
  data: StudentData;
  onChange: (data: Partial<StudentData>) => void;
}

export default function SpeakingStudentForm({
  data,
  onChange,
}: SpeakingStudentFormProps) {
  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <CardHeader className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <UserIcon className="text-blue-600" />
          Student Information
        </CardTitle>
      </CardHeader>

      <CardContent className="p-6 md:p-8 space-y-6">
        {/* Student Full Name */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="studentName">
            Student Full Name <span className="text-red-500">*</span>
          </Label>

          <Input
            id="studentName"
            placeholder="Enter student's full name"
            value={data.name}
            onChange={(e) => onChange({ name: e.target.value })}
          />
        </div>

        {/* Current Year Level */}
        <div className="flex flex-col gap-2">
          <Label>
            Current Year Level <span className="text-red-500">*</span>
          </Label>

          <Select
            value={data.yearLevel}
            onValueChange={(value) => onChange({ yearLevel: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select Year Level" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="Year 5">Year 5</SelectItem>
              <SelectItem value="Year 6">Year 6</SelectItem>
              <SelectItem value="Year 7">Year 7</SelectItem>
              <SelectItem value="Year 8">Year 8</SelectItem>
              <SelectItem value="Year 9">Year 9</SelectItem>
              <SelectItem value="Year 10">Year 10</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Public Speaking Experience */}
        <div className="flex flex-col gap-3">
          <Label>
            Has the student done public speaking before?
            <span className="text-red-500">*</span>
          </Label>

          <RadioGroup
            value={data.hasPublicSpeakingExperience}
            onValueChange={(value) =>
              onChange({ hasPublicSpeakingExperience: value })
            }
          >
            <div className="flex items-center gap-2">
              <RadioGroupItem value="Yes" id="experienceYes" />
              <Label htmlFor="experienceYes">Yes</Label>
            </div>

            <div className="flex items-center gap-2">
              <RadioGroupItem value="No" id="experienceNo" />
              <Label htmlFor="experienceNo">No</Label>
            </div>
          </RadioGroup>
        </div>

        {/* Improvement Goal */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="improvementGoal">
            What would you like your child to improve in?
            <span className="text-red-500">*</span>
          </Label>

          <Textarea
            id="improvementGoal"
            placeholder="Tell us what skills or areas your child would like to improve"
            rows={4}
            value={data.improvementGoal}
            onChange={(e) =>
              onChange({ improvementGoal: e.target.value })
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}