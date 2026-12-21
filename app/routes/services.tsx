import React, { type FC, useState, useEffect } from "react";

export default function services(): React.ReactElement {
  useEffect(() => {
    document.title = "Usluge - qm2 Studio";
  }, []);

  return <div>services</div>;
}
