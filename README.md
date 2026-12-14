# DevSecOps Labs: Securing CI/CD Pipeline (GitHub + Azure)

Starter repository for the hands-on labs. Click **Use this template** and create a
**public** repository named `devsecops-labs-userNN`, then open it in a 4-core Codespace.

There are no setup or solution scripts here on purpose: follow the Lab Instruction
document and type every command yourself.

| Folder | Lab | What you start with |
|---|---|---|
| (none) | Lab 1 · Walkthrough | You clone OWASP Juice Shop into `~/work` |
| `lab2-deps/` | Lab 2 · Dependency scanning | A `package.json` with old, vulnerable packages |
| `lab3-k8s/` | Lab 3 · Secure container & pod | Go app, secure deployment YAML, projected secret pod |
| `lab4-iac/` | Lab 4 · Jenkins IaC gate | `variables.tf` only; you write the rest |
| `lab5-app/` | Lab 5 · GitHub Actions to Azure Web App | A small Express app with a test |
| `lab6/`, `lab7/` | Lab 6 · SLO & incident drill, Lab 7 · Maturity | Nothing: you create these folders on Day 3 |

Tools (Docker, Azure CLI, Terraform, kubectl, kind, Node.js, Go) are installed by
`.devcontainer/devcontainer.json`. Scanners (Semgrep, OSV-Scanner, ZAP, Trivy, Checkov)
run as Docker images, as the instructions show.
