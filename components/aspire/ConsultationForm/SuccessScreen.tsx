"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function SuccessScreen() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Dialog
          open={open}
          onOpenChange={setOpen}
        >
        <DialogContent
            className="max-w-6xl h-[90vh] p-0 overflow-hidden"
            onPointerDownOutside={(e) => e.preventDefault()}
            onEscapeKeyDown={(e) => e.preventDefault()}
          >
          <DialogHeader className="sr-only">
            <DialogTitle>Book Your Consultation</DialogTitle>
          </DialogHeader>

          <iframe
            src="https://api.leadconnectorhq.com/widget/booking/dsuGNR1hc4XyGsuQ6ERd"
            className="w-full"
            style={{
              minHeight: "700px",
              border: "none",
            }}
            scrolling="no"
          />

          <Script
            src="https://link.msgsndr.com/js/form_embed.js"
            strategy="afterInteractive"
          />
        </DialogContent>
      </Dialog>

      <div className="w-full max-w-lg rounded-xl bg-white p-8 text-center shadow-lg">
        <h2 className="mb-4 text-2xl font-bold text-green-600">
          ✅ Success!
        </h2>

        <p className="mb-4 text-gray-700">
          Fire your question with the mentor now
        </p>

        <p className="text-sm text-gray-500">
          Please complete your consultation booking below.
        </p>
      </div>
    </>
  );
}