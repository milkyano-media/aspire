import { ghlFetch } from "./client";

export interface CreateOpportunityInput {
  contactId: string;
  name: string;
}

export async function createOpportunity(data: CreateOpportunityInput) {
  return ghlFetch("/opportunities/", {
    method: "POST",
    body: JSON.stringify({
      locationId: process.env.GHL_LOCATION_ID,

      pipelineId: process.env.GHL_PIPELINE_ID,

      pipelineStageId: process.env.GHL_STAGE_NEW_LEAD_ID,

      contactId: data.contactId,

      name: data.name,

      status: "open",

      monetaryValue: 0,
    }),
  });
}