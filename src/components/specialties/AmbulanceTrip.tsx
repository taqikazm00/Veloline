"use client";

import { useId, useState } from "react";
import { TRIP_POINTS, ambulanceCode, formatMileage } from "@/lib/billing-rules";
import { ChoiceGroup, NumberField, ToolAnswer, ToolCard } from "@/components/tools/ToolKit";
import { CodeChips } from "@/components/tools/CodeChips";

const LEVELS = [
  {
    value: "BLS",
    label: "BLS",
  },
  {
    value: "ALS1",
    label: "ALS level 1",
  },
  {
    value: "ALS2",
    label: "ALS level 2",
  },
  {
    value: "SCT",
    label: "Specialty care",
  },
];
const POINT_KEYS = Object.keys(TRIP_POINTS);
export function AmbulanceTrip() {
  const id = useId();
  const [level, setLevel] = useState("BLS");
  const [emergency, setEmergency] = useState("yes");
  const [origin, setOrigin] = useState("S");
  const [destination, setDestination] = useState("H");
  const [miles, setMiles] = useState("12.44");
  const code = ambulanceCode(level, emergency === "yes")!;
  const mileage = formatMileage(Number.parseFloat(miles));
  const points = POINT_KEYS.map((item) => ({
    value: item,
    label: item,
  }));
  return (
    <ToolCard
      tool="ambulance-trip"
      title="Build the trip’s claim line"
      tag="HCPCS"
      intro="The level is set by the care the patient needed and was given."
    >
      <div className="mt-4 grid gap-3">
        <ChoiceGroup label="Level of care" value={level} onChange={setLevel} options={LEVELS} />
        {(level === "BLS" || level === "ALS1") && (
          <ChoiceGroup
            label="Emergency"
            value={emergency}
            onChange={setEmergency}
            options={[
              {
                value: "yes",
                label: "Emergency",
              },
              {
                value: "no",
                label: "Non-emergency",
              },
            ]}
          />
        )}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-[0.8125rem] font-semibold text-muted">From</p>
            <ChoiceGroup
              label="Trip began at"
              className="mt-1"
              value={origin}
              onChange={setOrigin}
              options={points}
            />
          </div>
          <div>
            <p className="text-[0.8125rem] font-semibold text-muted">To</p>
            <ChoiceGroup
              label="Trip ended at"
              className="mt-1"
              value={destination}
              onChange={setDestination}
              options={points}
            />
          </div>
        </div>
        <NumberField
          id={`${id}-miles`}
          label="Loaded miles"
          unit="mi"
          step={0.1}
          value={miles}
          onChange={setMiles}
          max={1000}
        />
      </div>
      <ToolAnswer answerKey={`${code}-${origin}${destination}`}>
        <CodeChips
          codes={[
            {
              code,
              note: origin + destination,
            },
            ...(mileage
              ? [
                  {
                    code: "A0425",
                    note: `\xd7 ${mileage} mi`,
                  },
                ]
              : []),
          ]}
        />
        <p className="mt-3 text-[0.9375rem] leading-normal text-muted">
          {origin}
          {destination}: {TRIP_POINTS[origin].toLowerCase()} to{" "}
          {TRIP_POINTS[destination].toLowerCase()}. Only miles with the patient on board count, and
          Medicare wants them to a tenth of a mile on trips under 100 miles.
        </p>
      </ToolAnswer>
    </ToolCard>
  );
}
