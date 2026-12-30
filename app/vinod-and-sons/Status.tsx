"use client";

import { useEffect, useState } from "react";
import { indiaNow } from "@/lib/handstandHours";
import { salonStatus } from "@/lib/vinodHours";

export function Status() {
  const [text, setText] = useState("");
  useEffect(() => {
    const tick = () => {
      const { day, minutes } = indiaNow(new Date());
      setText(salonStatus(day, minutes).text);
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return <span>{text || "Open 9 AM to 10 PM, closed on Monday"}</span>;
}
