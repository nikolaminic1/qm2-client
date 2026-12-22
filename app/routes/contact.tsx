import React, { type FC, useState, useEffect } from "react";

export default function contact(): React.ReactElement {
  useEffect(() => {
    document.title = "Kontakt - qm2 Studio";
  }, []);

  return <div className="px-8">contact</div>;
}
