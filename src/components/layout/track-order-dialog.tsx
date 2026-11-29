"use client";

import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

/** Flat Track Order dialog: hairline input, full-width vermilion submit. */
export default function TrackOrderDialog({
  children,
}: {
  children: React.ReactNode;
}) {
  const [orderId, setOrderId] = useState("");

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Track order</DialogTitle>
          <DialogDescription>
            Enter the order ID from your confirmation message to check delivery
            status.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            setOrderId("");
          }}
          className="flex flex-col gap-4"
        >
          <label htmlFor="order-id" className="sr-only">
            Order ID
          </label>
          <input
            id="order-id"
            name="orderId"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            required
            placeholder="Order ID"
            value={orderId}
            onChange={(event) => setOrderId(event.target.value)}
            className="w-full border border-[#24242C] bg-[#0A0A0D] px-3 py-2.5 font-mono text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] transition-colors duration-150 focus:border-[#3A3A46] focus:outline-none"
          />

          <DialogFooter>
            <button
              type="submit"
              className="w-full border border-[#FF5722] bg-[#FF5722] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[#0A0A0D] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-[#F8FAFC] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              Track order
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
