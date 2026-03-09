## Objectives
**Technology Objectives**
- Azure DevOps
- Application Insights
- Azure AD
- Windows Virtual Machines
- Azure SQL
- Azure Backup Vault
- Azure Site Recovery
- Azure Security Center
- Mobile Device Management
- Application Service Environment

**Job Task Objectives**  
_Application Development_
- 1.2 Describe DevOps and why it is important to customers and their end-users
- 1.3 Leverage application development experience to share customers' decisions to consume Azure services.
- 1.4 Identify the concepts of cloud architecture patterns and designs
- 1.5 Describe and justify end-to-end security and compliance based on customer industry, goals, and strategies
- 1.6 Describe concepts related to the benefits of using Azure for applications

_Infrastructure_
- 1.1 Gather information about existing enterprise architecture
- 1.2 Gather non-functional requirements
- 2.1 Design a site recovery strategy
- 2.3 Design a disaster recovery strategy
- 3.2 Design and manage Azure subscriptions
- 4.8 Design and implement Azure AD Privileged Identity Management (PIM)
- 4.9 Design, implement, and manage hybrid identity
- 4.10 Design security configuration 
- 6.4 Integrate on-premises network with Azure virtual network
- 7.8 Integration with third-party monitoring tools
- 10.2 Design a data protection strategy
- 10.4 Plan for data warehousing
- 10.5 Design a monitoring strategy for the data platform

_Data_
- 1.1 Explain MS Data services
- 1.2 Examine MS Data services' position in the data landscape, including the offerings of competitors on-premises and in the cloud
- 1.3 Summarize non-proprietary data platform and integration concepts
- 1.4 Maintain knowledge of competitors' products and services, and what is happening in the space

## Overview
The claims application is a custom-built, .NET web application. Its functionality, in the back-office, is very similar to that of a CRM.  Each morning, field agents will log into the website via their personal, mobile device&mdash;phone, tablet, or laptop&mdash;to view appointments for the day. These appointments could be anything from sales calls to meeting on-site with a customer who is needing to file a claim. Finally, it is not uncommon for agents to be crossing town many times throughout the day to service on-site calls.  

The website was redesigned a few years ago for responsive design, but because there can sometimes be a massive amount of data captured, it is still time-consuming on mobile devices. Often times, field agents will copy-paste content between form fields in order to expedite the forms submission. {{company.short}} is unclear whether any data has been compromised by an associate.

**Additional notes:**
- Personal devices along with copy-paste are great indicators for Mobile Device Management.  Even though MDM isn't part of the Azure Infra/Dev story, participants should be aware of complimentary services.

- Participants may consider a native, mobile application for field agents.

- Machine Learning w/ Bing Maps may be introduced to optimize routes for field agents.

## Current architecture
With the exception of the rogue, claims submission application, the main application has two tiers - web front-end ("WFE"), which includes all business logic, and the data layer. The application is running on a web farm of two load-balanced Windows 2008 virtual servers (8 cores, 16 GB RAM, each) and a separate SQL cluster.

The claims management database size is 89 GB (excluding images), 2.4 TB (including images).  Images are stored in the database as type _FILESTREAM_. The data warehouse size is 790 GB and does not store any images.

Per {{ciso.name.first}}'s recommendations, {{cio.name.first}}'s team purchased an F5 firewall a little over a year ago to protect the environments.  However, due to current backlog overhead, very few of the features have been implemented. The current configuration for the F5 appliance is as follows:
- Blocking all incoming ports _except_ TCP 80 (HTTP) and 443 (HTTPS)
- All outgoing ports and protocols are open and allowed
- Outgoing requests are compared to an IP blacklist
- Basic quality-of-service ("QoS")
- Dynamic VPN tunneling encrypted with IKE2 (for connectivity from regional offices)
- Basic DDoS configured with a request frequency threshold (for large HTTP uploads, this sometimes creates false-positives)
- _No_ deep packet inspection has been configured

The F5 appliance still has an active subscription.

{{company.short}}'s infrastructure is hosted and managed by VMware vSphere 5.0.  {{company.short}}'s licensing is up-to-date, but due to a lack of resources&mdash;infrastructure and human&mdash;they have not upgraded.

Operations has a SIEM tool (Splunk) on-premises for monitoring all performance and system logs.  The application, itself, has very minimal logging, but all logs from the application are also ingested.

**Additional notes:**
- All users of the application are stored in the SQL database using the standard .NET identity provider.  All employees have accounts in the local Active Directory.

- There is currently an initiative to sync accounts with Office365, but that isn't slated to be complete for another three months. Once the sync is completed, the claims application can provide B2B authentication for employees and B2C authentication for customers.

- The application provides a mechanism for updating user passwords in the database.  However, to update system passwords, employees must contact the operations team to perform a reset.  This adds additional stress to the operations team.

- There are hundreds of applications with dependencies and the types and exact number of dependencies are unknown. When {{cio.name.first}} attempts to turn off a VM that appears to not be used, something breaks. {{company.short}} needs a way to assess and map dependencies. {{company.short}} is looking for help to identify these dependenices.

- There are at least two tools that could be used to identify dependencies: Movere and Azure Migration Assistant (AMA).  However, AMA requires VMware vSphere _5.5_ and {{company.short}} is currently running 5.0.  {{company.short}} could leave the infrastructure running at a 5.0 operational level, but a minor upgrade is still required.

- Azure SQL does not currently support _FILESTREAM_ column types. If participants choose to migrate the database to Azure SQL, the files will need to be "exported" to blob storage and the application will need to be refactored.

- The application does not have any MSIs or 3rd-party "installables." Therefore, the application could move to Azure App Service.

- F5 is an _expensive_ device and {{company.short}} is not really using any of its benefits.  The F5 has no application firewall configured. The F5 license could be moved to the cloud via the Azure Marketplace appliance; or, simply use an Azure Application Gateway with a configured Web Application Firewall (WAF).   

  **NOTE:** Currently, individual OWASP rules cannot be configured. Either a rule is off or on.  Some rules may conflict with web applications that are poorly architected.  This is traditionally found with languages like Perl and PHP, but has been uncovered in .NET applications, as well.

- Branch offices connect to the data center via a VPN tunnel.  Field agents do not require network access.

- {{cio.name.first}} should request that the proposed architecture prevent against the DDoS false-positives that {{company.short}} is currently experiencing.  This requirement should lead participants to explore Azure DDoS Protection Standard as it sends unknown requests through a machine learning algorithm to better determine if the request is indeed part of an attack.

- Be aware of end of support for Windows Server and SQL. Additionally, be aware of the options for extending support by moving VMs to the cloud.

- Participants should address how logs from Azure can be supplied to Splunk to allow {{company.short}} to monitor cloud resources.  Participants should call out Application Insights for application monitoring.

- Participants may also want to address data protection for regulatory compliance using Azure Information Protection and Windows Defender ATP.

## Claims submission
The claims submission application was promoted to production without authorization but this took months to uncover.  This deployment is what ended the employment of {{dirSoftware.name.first}} {{dirSoftware.name.last}}'s predecessor. The submission application has not been checked for security or any regulatory compliance, and currently connects to the SQL Server database on-premises.

The environment is still not managed by IT.  The software team has sole access to it and, this fact alone, exposes a lot of security risks.

**Additional notes:**
- The submission application needs to be brought under IT control with proper governance applied.

- The application must comply with all regulations (e.g. PCI, HIPAA, GDPR, etc.)

- All necessary data is moved between claims management and claims submission databases by SSIS packages.  Based on the _type_ of data, packages run on schedules varying from every half hour to once every 24 hours. 

- At the facilitator's discretion, a storyline could be added around a customer, who has just been in an accident, is frantic and cannot find their insurance policy number.  The wait time for an operator is too long and they cannot remember their username and password which is stored on their home PC.  How could they start the claim process via a bot?

## Claims processing
This is a very tedious process and costs the company a lot of unnecessary expense. Processing agents have to manually read through, often times, _many_ pages to understand what the submitted claim is concerning. Once, the nature of the claim has been determined, the claim may need to be rerouted to a different department (e.g. home vs. auto).  After all of this, it may be determined that not all of the required paperwork has been provided delaying the process for the customer and continuing to cost {{company.short}} a fortune.

It has been determined that simply having an automated decision tree for determining between home, auto, or other could save {{company.short}} 30-40% in annual overhead, not to mention the increase in customer satisfaction.

There is also an extensive amount of time in which processing agents are searching for claims. The only fields that are currently searchable are policy number, social security number (similar to an insurance identification number or a National Insurance number), first and last name.  If the primary insured is communicating with the claims agent, this may not be a problem.  However, if a family member is communicating with the claims agent, they may not know the social security number or policy number. The first and last name may return hundreds, if not thousands, of results.

Claims agents frequently receive cases that, they feel, may have similarities to previous claims.  It would be ideal for these agents to have the ability to find similar claims to help determine possible outcomes for the current case.  Unfortunately, agents do not have the ability to search across claims.  

**Additional notes:**
- Participants can use any number of Cognitive Services demos. The demos can illustrate the ability to determine content, sentiment analysis, etc., without requiring any custom search implementation.

- Using in-the-box machine learning models, images can be processed within a binary tree.  Complex models can be added to larger trees.  All in all, upon determination of image and text content, claims can automatically be routed to the proper department.

- Cognitive services also offers searching of documents, images, etc., based on meta tagging.  Should {{company.short}} require more complex searching capabilities, Azure Search can be used.

## Providing proof of insurance
Currently, proofs of insurance are submitted to individual state agencies in CSV file format via SFTP. These submissions take place nightly and are PowerShell scripts executed by Windows Timer jobs.

The scripts are very error-prone and difficult to troubleshoot. Making matters worse, agencies change file formats and other requirements on a frequent basis requiring the scripts to be constantly updated.

The constant regression of these scripts is the primary delay in providing updated coverage information to state agencies.

States have new delivery mechanisms such as SOAP and REST APIs.  However, the feature to support these processes would need to be implemented.  And, with government regulations constantly changing, any suggested mechanism must have the ability to be quickly updated. 

**Additional notes:**
- For automating submissions, {{company.short}} could use any number of Azure Automation tools.

- For submitting proofs of insurance, {{company.short}} could utilize API Management as a proxy for sending data. Then, if the company modifies payload configurations, {{company.short}} could easily be modified while requiring very little, if any, code changes.

- API management can later be utilized by other services (e.g. a mobile app, bot, etc.) for retrieving data by customers or other parties.

## Source code, testing, and deployment
All source code is currently residing in TortoiseSVN and new backlog items are tracked in TFS 2015. Code is checked-in against TFS work items and is correlated via TurtleTFS, an SVN plugin. A few years ago, there was a desire to move to a newer source code repository. However, code has not been migrated due to lack of resources.

All potential deployments of the application must first be approved by change and configuration management teams. Once the approval is given, a {{company.short}} senior architect will build and package the application into a compressed file.  

The compressed file is provided to the operations team, which then, during the scheduled maintenance window, will perform the deployment.  The operations team is responsible for manually updating the _web.config_ with the production SQL connection string and performing any additional configuration on the server(s).

If the deployment is unsuccessful, then there is a manual rollback.  Additional testing will be conducted and the necessary approvals must once again be granted prior to another attempt.  This could require additional weeks for a single deployment.

All testing is performed locally on development machines.  Developers do not have access to production environments.

**Additional notes:**
- {{company.short}} has no current load testing nor any SLAs for response time.  {{company.short}} is interested in adding load testing to their testing and deployment pipelines, and is looking to Microsoft for help in SLA recommendations.

- Participants should look to provide some type of CI/CD solution with Azure DevOps. This will accomplish two things: 1) reduce the manual deployments and, thus, freeing up operations; and, 2) allow {{company.short}} to deploy changes more frequently. The first point of attack is migrating the current backlog to ADO using tooling. The second is to migrate source code.

- The CI/CD story should also include automated builds, with change/configuration management, and deployments.

- Because the application is under development, participants should suggest looking at Azure Key Vault for storing SQL connection strings.

## Data
PCI compliance requires that all data be kept for _at least_ seven years for auditing purposes.  {{company.short}} must comply, but prefers all _non-PII_ older than seven years be deleted automatically.  Additionally, any non-PII data should be kept for descriptive and predictive analysis.

Currently, a member of the operations team will execute some scripts on a quarterly basis. The scripts are executed manually and within a transaction scope in order to ensure the right data is purged.

There is currently no encryption for SQL data at rest, which is another security/compliance failure.

**Additional notes:**
- Data in Azure SQL can be purged automatically in some regards with various Azure tools.  Once the O365 migration has completed in three months, all PII can be stored in Azure AD and a Guid of the user is the only reference stored in Azure SQL.

- Azure Automation can be used to remove blobs older than seven years.

- Currently in preview and therefore not currently compliant is [Azure Blob Storage lifecycle management](https://azure.microsoft.com/en-us/blog/azure-blob-storage-lifecycle-management-public-preview/). Because it's not currently compliant, ABS lifecycle management cannot be used by {{company.short}}, but participants should know that this feature is on the horizon.

- Participants should be able to speak about and demo Azure SQL encryption for data at rest.