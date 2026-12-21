import React, { type FC, useState, useEffect } from "react";

export default function reference(): React.ReactElement {
  useEffect(() => {
    document.title = "Reference - qm2 Studio";
  }, []);

  return <div>reference</div>;
}
