import { getStore } from "@netlify/blobs";
import { indexNowKey, ping, STORE_NAME } from "../../src/surfaces/indexnow";

interface DeployEvent {
  payload?: { context?: string; ssl_url?: string; url?: string; deploy_ssl_url?: string };
}

const site = "https://ethereumclassic.org";

export default async (request: Request) => {
  const event = (await request.json().catch(() => ({}))) as DeployEvent;
  const deploy = event.payload ?? {};
  const deployUrl = deploy.deploy_ssl_url ?? deploy.ssl_url ?? deploy.url;
  if (!deployUrl) {
    console.log("indexnow: no deploy address in the event, skipped");
    return new Response(null, { status: 204 });
  }
  const result = await ping({
    context: deploy.context,
    deployUrl,
    site,
    key: process.env.INDEXNOW_KEY ?? indexNowKey,
    store: getStore(STORE_NAME),
    log: console.log,
  });
  console.log(`indexnow: ${JSON.stringify(result)}`);
  return new Response(null, { status: 204 });
};
