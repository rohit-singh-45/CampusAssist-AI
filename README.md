\# CampusAssist AI – Smart Campus Support Agent



\*\*Track:\*\* PS11 – AI Agents \& MCP  

\*\*Built with:\*\* JavaScript, Node.js, Docker, GraftCode Gateway, MCP and Google Antigravity.



\## Overview



CampusAssist AI is an AI-powered campus support assistant that helps students access academic information and basic college support services through natural language.



It uses GraftCode Gateway to expose JavaScript backend methods as Model Context Protocol (MCP) tools, allowing an AI agent to discover and invoke them.



\## Features



1\. \*\*Student Profile:\*\* Retrieve student details using a roll number.

2\. \*\*Attendance Checker:\*\* Calculate attendance percentage and eligibility.

3\. \*\*Attendance Planner:\*\* Calculate the additional consecutive classes required to reach a target attendance percentage.

4\. \*\*Campus Notices:\*\* Retrieve available campus announcements.

5\. \*\*Support Tickets:\*\* Generate a support ticket with an ID and Open status.



\## Architecture



Student → Google Antigravity AI Agent → MCP → GraftCode Gateway → JavaScript CampusService



\## Technology Stack



\- JavaScript

\- Node.js

\- Docker

\- GraftCode Gateway

\- Model Context Protocol (MCP)

\- Google Antigravity



\## Project Structure



```text

CampusAssist-AI/

├── .agents/

│   └── mcp\_config.json

├── .gitignore

├── Dockerfile

├── index.js

└── package.json

```



\## Run Locally



\### Prerequisites



\- Node.js

\- Docker Desktop

\- Git



\### 1. Clone the repository



```bash

git clone https://github.com/YOUR\_USERNAME/CampusAssist-AI.git

cd CampusAssist-AI

```



\### 2. Build the Docker image



```bash

docker build -t campusassist-ai:test .

```



\### 3. Start the Gateway



```bash

docker run -d -p 80:80 --name campusassist\_gateway campusassist-ai:test

```



\### 4. Check Gateway logs



```bash

docker logs campusassist\_gateway

```



The local MCP endpoint is:



`http://localhost:80/mcp`



\## Connect an MCP Client



The workspace configuration is stored in `.agents/mcp\_config.json`:



```json

{

&#x20; "mcpServers": {

&#x20;   "CampusAssist": {

&#x20;     "serverUrl": "http://localhost:80/mcp"

&#x20;   }

&#x20; }

}

```



Open the project in a compatible MCP client and allow the connection.



\## Available MCP Tools



| Tool | Description |

|---|---|

| `getStudentProfile` | Retrieves a student profile |

| `checkAttendance` | Calculates attendance percentage |

| `calculateRequiredAttendance` | Calculates additional classes needed |

| `getNotices` | Retrieves campus notices |

| `createSupportTicket` | Creates a support ticket |



\## Testing



All five MCP tools were tested successfully through the local GraftCode Gateway.



An end-to-end workflow was also tested using Google Antigravity:



\- Retrieved student profile for roll number 101.

\- Checked attendance of 60 out of 100 classes.

\- Calculated 60 additional consecutive classes to reach 75%.



\## Current Limitations



\- Student records and notices are demonstration data stored in the JavaScript implementation.

\- Support tickets are generated as demonstration responses and are not persisted in a database.

\- This is a prototype and is not connected to an actual college ERP or student database.



\## Future Scope



\- Integration with a college ERP system.

\- Persistent ticket storage using a database.

\- Real-time attendance synchronization.

\- More student services and administrative tools.



\## Hackathon



Built for \*\*Build with GraftCode\*\*.



\*\*Track:\*\* PS11 – AI Agents \& MCP



\#BuildWithGraftCode



