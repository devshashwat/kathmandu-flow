# Security

Kathmandu Flow serves static files. Model runs and scenario handling happen in the browser. The main trust boundaries are local or imported JSON, packaged geographic data, dependencies, build workflows and the host's static asset integrity.

Treat imported data as untrusted. Validate format, size, compatible network and demand versions and referenced edge IDs. Keep external text rendered as text, and keep secrets, private movements and personal data out of scenarios, examples and issue attachments.

Use GitHub private vulnerability reporting for security issues when the published repository enables it. If it is unavailable, use the published maintainer's contact when one is provided. Ordinary bugs and data corrections can use the public issue forms. Include the affected version, smallest relevant input and impact in a private security report. [GitHub private vulnerability reporting](https://docs.github.com/en/code-security/security-advisories/working-with-repository-security-advisories/privately-reporting-a-security-vulnerability)
