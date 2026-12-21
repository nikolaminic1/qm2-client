import React, { type FC, useState, useEffect } from "react";

export default function About(): React.ReactElement {
  useEffect(() => {
    document.title = "O nama - qm2 Studio";
  }, []);

  return <div>About page</div>;
}
