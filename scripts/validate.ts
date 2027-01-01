// pnpm check:content. The content checks every build starts with, without the build.

import { contentRoot } from "../src/content-root";
import { formatIssue } from "../src/graph/index-scan";
import { validateContent } from "../src/graph/validate";

const { errors, warnings } = await validateContent(contentRoot());
for (const warning of warnings) console.warn(warning);
for (const error of errors) console.error(formatIssue(error));
console.log(`${errors.length} content ${errors.length === 1 ? "error" : "errors"}`);
process.exitCode = errors.length ? 1 : 0;
