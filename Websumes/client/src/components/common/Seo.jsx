import { useEffect } from "react";
import { applySeoToDocument } from "../../seo/head";
import { getSeoForPath } from "../../seo/routes";

export default function Seo({ path }) {
  useEffect(() => {
    const config = getSeoForPath(path);
    if (config) {
      applySeoToDocument(config);
    }
  }, [path]);

  return null;
}
