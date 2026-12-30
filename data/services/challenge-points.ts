/**
 * Common problems each service addresses. Shown on the service detail pages and in
 * the Core Challenge card on the main service pages, so edit the wording here once.
 */
const pointsByService: Record<string, string[]> = {
  "ai-data-innovation": [
    "Fragmented, localized models that fail to integrate into real-time transactional systems.",
    "High compute latency during model inference causing performance drops and customer churn.",
    "Absence of continuous evaluation, leading to rapid model decay and operational drift.",
  ],
  "cloud-services": [
    "Over-allocated virtual hardware driving uncontrolled cloud spend and billing anomalies.",
    "Lack of geo-redundant configurations resulting in catastrophic system downtime.",
    "Slow, manual response mechanisms to traffic peaks, leading to platform unresponsive states.",
  ],
  "devops-automation": [
    "Inconsistent environments causing configuration drift between development and production.",
    "Absence of automated validation loops, causing critical defects to reach live environments.",
    "Slow, manual server builds causing severe deployment bottlenecks and delays.",
  ],
  "cybersecurity": [
    "Undetected package vulnerabilities deployed to production without validation.",
    "Non-compliance with GDPR, HIPAA, or FSQS exposing the firm to heavy legal penalties.",
    "Unmanaged access rights allowing privilege escalation and internal data leakage.",
  ],
  "software-development": [
    "Tightly coupled logic preventing independent feature deployment and upgrades.",
    "Slow, unoptimized page speeds degrading overall search rankings and UX.",
    "High overhead cost of maintaining legacy code compared to microservices.",
  ],
  "digital-transformation": [
    "Siloed communication and paper-heavy approvals slowing transaction speeds.",
    "Outdated database engines incapable of supporting modern API requirements.",
    "Siloed systems leading to duplicate data processing and operations delays.",
  ],
  "data-engineering": [
    "Slow, batch-oriented data processing delaying strategic operational reports.",
    "No unified schema registry, creating conflicting definitions of core business KPIs.",
    "High cloud database query costs due to unindexed, unstructured data lakes.",
  ],
  "managed-services": [
    "Reactive issue response due to lack of advanced telemetry dashboard alerts.",
    "High MTTR (Mean Time to Resolution) leading to system downtime.",
    "Inconsistent system backups and failover checks exposing data to loss.",
  ],
  "qa-testing": [
    "Inadequate test coverage leading to critical service crashes in live environments.",
    "Slow manual testing cycles delaying product release windows.",
    "Inconsistent layout validation causing brand damage on mobile browsers.",
  ],
  "it-consulting": [
    "Redundant SaaS licenses and server expenses across disconnected teams.",
    "Vague cloud transition strategies causing delays in transformation cycles.",
    "Complex custom-coded structures where a simpler SaaS product suffices.",
  ],
  "ai-consulting": [
    "AI pilots that stall because no one owns the route from idea to production.",
    "Budget spread across disconnected tools without a clear business priority.",
    "Unclear rules on data use, risk and approval slowing every decision.",
  ],
  "ai-modernization": [
    "Legacy applications that cannot share data with modern AI tools.",
    "Manual, repetitive processes that hold back teams and delay customers.",
    "High-risk code changes because older systems lack tests and documentation.",
  ],
};

/** Points written for one specific capability, keyed "service/capability". */
const pointsByCapability: Record<string, string[]> = {
  "ai-data-innovation/mlops-ai-operations": [
    "Disconnected, one-off models that never quite fit into your live business systems.",
    "Slow response times when models run, leading to lag and frustrated customers.",
    "No ongoing checks in place, so accuracy slips and results drift over time.",
  ],
  "ai-data-innovation/mlops-pipeline-engineering": [
    "Disconnected, one-off models that never quite fit into your live business systems.",
    "Slow response times when models run, leading to lag and frustrated customers.",
    "No ongoing checks in place, so accuracy slips and results drift over time.",
  ],
  "ai-data-innovation/machine-learning-engineering": [
    "Standalone models that don't talk to your core business systems or day-to-day operations.",
    "Slow response times that frustrate users, drive people away, and quietly cost you revenue.",
    "No one keeps an eye on performance, so models quietly lose accuracy as your data changes.",
  ],
  "ai-data-innovation/ai-agents-automation": [
    "Disconnected, one-off models that never quite fit into your live business systems.",
    "Slow response times when models run, leading to lag and frustrated customers.",
    "No ongoing checks in place, so accuracy slips and results drift over time.",
  ],
  "ai-data-innovation/generative-ai-solutions": [
    "Separate AI models that struggle to connect with existing business applications.",
    "Slow AI processing that affects system performance and customer experience.",
    "Limited AI monitoring, resulting in outdated information and less accurate results.",
  ],
  "cloud-services/google-cloud-services": [
    "Excess cloud resources increase spending and create unnecessary costs.",
    "Poor backup and redundancy planning can lead to unexpected downtime.",
    "Manual scaling slows performance during traffic spikes and increases service disruptions.",
  ],
  "cloud-services/azure-services": [
    "Over-allocated virtual infrastructure leading to unnecessary cloud costs and billing inefficiencies.",
    "Lack of geo-redundant configurations increasing the risk of critical system downtime.",
    "Slow, manual response processes during traffic spikes, causing platform performance issues and unresponsive states.",
  ],
  "cloud-services/aws-services": [
    "Unused AWS resources increasing monthly spending and creating unnecessary infrastructure costs.",
    "Single-region deployments leaving critical applications exposed to unexpected service interruptions.",
    "Manual resource adjustments during demand increases causing slower performance and operational disruption.",
  ],
  "cloud-services/cloud-architecture": [
    "Over-allocated cloud resources causing excessive infrastructure spend and unpredictable billing issues.",
    "Limited geo-redundant cloud architecture creating higher risks of critical service disruptions.",
    "Slow, manual scaling processes during traffic spikes, resulting in platform slowdowns and outages.",
  ],
  "cloud-services/cloud-security": [
    "Unidentified cloud vulnerabilities reaching production without proper security validation.",
    "Non-compliance with GDPR, HIPAA, or FSQS exposing organisations to regulatory and financial risks.",
    "Unmanaged access rights allowing privilege escalation and unauthorised internal data access.",
  ],
  "cloud-services/cloud-migration": [
    "Unused cloud resources increasing unnecessary spending and unexpected billing costs.",
    "Limited redundancy across environments creating greater exposure to service interruptions.",
    "Manual workload management making traffic spikes harder to handle efficiently.",
  ],
  "cybersecurity/vulnerability-management": [
    "Undetected vulnerabilities reaching production without proper assessment or remediation.",
    "Unresolved security weaknesses creating compliance risks across GDPR, HIPAA, or FSQS requirements.",
    "Unmanaged vulnerabilities and access controls increasing the risk of privilege escalation and internal data exposure.",
  ],
  "cybersecurity/vulnerability-management-services-uk": [
    "Undetected vulnerabilities reaching production without proper assessment or remediation.",
    "Unresolved security weaknesses creating compliance risks across GDPR, HIPAA, or FSQS requirements.",
    "Unmanaged vulnerabilities and access controls increasing the risk of privilege escalation and internal data exposure.",
  ],
  "cybersecurity/security-assessment": [
    "Hidden vulnerabilities can reach production without proper security assessment or validation.",
    "Security assessments can uncover GDPR, HIPAA compliance gaps before they create regulatory risks.",
    "UK security assessment services can identify excessive access privileges and reduce the risk of unauthorised data exposure.",
  ],
  "cybersecurity/security-assessment-services-uk": [
    "Hidden vulnerabilities can reach production without proper security assessment or validation.",
    "Security assessments can uncover GDPR, HIPAA compliance gaps before they create regulatory risks.",
    "UK security assessment services can identify excessive access privileges and reduce the risk of unauthorised data exposure.",
  ],
  "devops-automation/devsecops": [
    "Inconsistent environments leading to configuration drift across development stages.",
    "Lack of automated validation processes allowing critical security defects to reach production.",
    "Slow, manual infrastructure builds creating deployment bottlenecks and release chaos.",
  ],
  "managed-services/managed-cloud": [
    "Waiting for things to break instead of catching them early, with no proper monitoring in place.",
    "Slow issue resolution that keeps your systems down longer than they need to be.",
    "Backups and failover checks that aren't consistent, leaving your data at risk.",
  ],
  "managed-services/cloud-managed-services": [
    "Waiting for things to break instead of catching them early, with no proper monitoring in place.",
    "Slow issue resolution that keeps your systems down longer than they need to be.",
    "Backups and failover checks that aren't consistent, leaving your data at risk.",
  ],
  "managed-services/infrastructure-management": [
    "Slow, reactive fixes caused by missing real-time monitoring and alerting tools.",
    "Lengthy resolution times (MTTR) causing avoidable downtime across critical systems.",
    "Unreliable backups and untested failover processes leaving your data at risk.",
  ],
};

export function getChallengePoints(serviceSlug: string, capabilitySlug?: string): string[] {
  return (
    (capabilitySlug && pointsByCapability[`${serviceSlug}/${capabilitySlug}`]) ||
    pointsByService[serviceSlug] ||
    pointsByService["ai-data-innovation"]
  );
}
