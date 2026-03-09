## Objectives
**Technology Objectives**
- Azure DevOps
- Azure Key Vault
- Application Insights
- Linux Virtual Machines
- CosmosDB
- Azure Kubernetes Service
- Azure Analysis Services
- Power BI

**Job Task Objectives**  
_Application Development_
- 1.1 Display deep knowledge of Azure App Development
- 1.2 Describe DevOps and why it is important to customers and their end-users
- 1.3 Leverage application development experience to share customers' decisions to consume Azure services.
- 1.4 Identify the concepts of cloud architecture patterns and designs

_Infrastructure_
- 1.1 Gather information about existing enterprise architecture
- 1.6 Optimize consumption strategy
- 1.7 Document detailed solution design
- 1.9 Design a monitoring strategy for the solution
- 2.2 Design a monitoring strategy for the solution
- 4.8 Design and Implement Azure AD Privileged Identity Management (PIM)
- 6.1 Design a networking strategy
- 7.1 Design a monitoring strategy for infrastructure 
- 7.5 Analyze resource utilization 
- 9.1 Establish Azure Automation
- 9.2 Implement Infrastructure as code
- 9.3 Describe CI/CD Process
- 10.4 Plan for data warehousing
- 10.5 Design a monitoring strategy for the data platform

_Data_
- 1.1 Explain MS Data services
- 1.2 Examine MS Data services' position in the data landscape, including the offerings of competitors on-premises and in the cloud
- 1.3 Summarize non-proprietary data platform and integration concepts
- 1.4 Maintain knowledge of competitors' products and services, and what is happening in the space

## Overview
Portal sites are owned by independent, smaller companies who wish to provide the same services as {{company.short}}, but are not able to financially do so.  Therefore, these smaller companies subscribe to a SaaS product of {{company.short}}.  With the subscription, the smaller company receives a custom-branded site and all of the supporting back office to allow them to sell the same products and services.  

All emails and correspondence to customers appear to come from the smaller companies.  Additionally, each company has a dedicated, virtual telephone number.  When customers of a company call the virtual number, help desk support answers as if an employee of the company&mdash;not {{company.short}}. All services, however, are actually purchased from and financially backed by {{company.short}}. In reality, the smaller companies are nothing more than independent resellers of {{company.short}}'s products and services.

## Current architecture
The current architecture is pretty straightforward. The application is currently a monolithic application that has been redeployed for _each_ tenant.  With the exception of the custom branding, all logical code and database schemas are the same for all tenants.  {{company.short}} has multiple dedicated, _non-sharded_ MongoDB clusters hosted on Azure and managed by mLab.  All tenants have their own, independent database being hosted in one of the manage MongoDB instances.

{{company.short}} requires all services and/or applications handling PII and HIPAA data to be run under _privileged, named user_ accounts (e.g. not _root_) for increased security.  This is not a PCI requirement, but a {{company.short}} requirement.  Therefore, each of the services in each tenant run under a privileged account.

**Additional notes:**
- All libraries for Node are standard, public NPM packages and require no specific hardware or operating system.

- It is **important** that facilitators recite the following conditions. This will challenge (and prevent) participants from _reasonably_ moving the MongoDB databases to CosmosDB due to the astronomical difference in costs. If you were to perform the math, the current implementation below would cost approximately $20K/month in mLab. The cost of supporting the below configuration in Azure CosmosDB would be approximately $37K/month for a 3-year reserved instance or almost $60K/month for Pay-Go. This is due to the mixture of database sizes and concurrent operations, while primarily being associated with the required number of CosmosDB RUs.
  - There are currently 350+ tenants (partners). Some tenants have as many as 200k-250k+ customers.
  - Each request to a partner site requires _multiple_ simultaneous reads on the database. The current site traffic for all partner sites results in over 50M requests on the database per minute (800K+/sec). These operations are only for website requests and do not include on-going background services.
  - The initial database size for a portal is 2.5GB. The average database is 13.7GB with some larger customers reaching space capacities of over 35GB.
  - Total MongoDB size is approximately 5TB.

- {{company.short}} is already hosting their mLab instance on Azure. Until the application is refactored with an architecture built on microservices, participants should simply leave the mLab instance in the {{company.short}}'s mLab environment. (NOTE: At one point, mLab offered an Azure Marketplace solution, but has since removed the offering. see ref. [mLab](https://docs.mlab.com/20160622-maintenance-event/))

- Each tenant is alloted 4GB of RAM and 20GB of space for the portal and admin sites.

## Reporting
There are currently hundreds of reports delivered by SSRS. These reports are embedded into the custom-branded sites' administration areas. The reports offer very little customization with the data being filtered for each tenant (e.g. a tenant can only see data for their customers). The tenants have some additional filtering capabilities within the reports. But, again, tenants can only filter within their own datasets.

Tenants have requested a more dynamic approach to reporting. With the data exposed to them, customers would like to compose their own reports and visuals for data points that are most important to them.

**Additional notes:**
- The intervals in which data is moved from MongoDB to the data warehouse vary based on the type of data.  Some data is moved as frequently as every 30 minutes, while other data is moved once a day.

- Participants will most likely suggest Power BI. However, they should pay close attention to how the reports are configured in order to reduce licensing costs to {{company.short}}. If the reports are _embedded_ into the application, then {{company.short}} will only be required to license a small number of seats&mdash;basically, license just enough seats for the Power BI developers who are exposing the data and building the queries. None of the tenants using the embedded reports require a license.  If, however, participants choose to expose the data via web services or ODATA for the customers to build their own reports with Power BI, a license will be required for each report builder, for each customer.  As an example, if a single customer has two people building reports, {{company.short}} will be required to buy two licenses _just_ for that customer.

## General deployment process
All source code is currently stored in TFS 2015 along with all backlog items.

All potential deployments of the application must first be approved by change and configuration management teams. Once the approval is given, a {{company.short}} senior architect will package the application into a compressed file.  

The compressed file is provided to the operations team, who then, during the scheduled maintenance window, will perform the deployment.  The operations team is also responsible for manually performing any additional configuration in the tenant environments.

If the deployment is unsuccessful, then there is a manual rollback _for all tenants_.  Additional testing will be conducted and the necessary approvals must once again be granted prior to another attempt.  This could require additional weeks for a single deployment.

All testing is performed locally on development machines.  Developers do not have access to production environments.

**Additional notes:**
- All deployments to tenant environments are manually conducted by the operations team.

- Participants should note that it's an all-or-nothing deployment.  If one tenant's deployment fails, then all systems are rolled back manually by the operations team. This is to ensure that all tenants run the same codebase and have identical database schemas.

- Regression testing is performed by randomly selecting 10-20 tenants on each deployment to validate a successful deployment.  Issues with other tenants are only identified when that tenant contacts support.

- Participants should look to provide some type of CI/CD solution with Azure DevOps. This will accomplish two things: 1) reduce the manual deployments and, thus, freeing up operations; and, 2) allow {{company.short}} to deploy changes more frequently. 

- The CI/CD story should also include automated builds, with change/configuration management, and deployments.

## Tenant deployments
There's not much additional information for describing deployments for individual tenants. The applications are standard single-page applications ("SPAs"). All business logic and database schemas are the same for each tenant. The only difference between tenants is the user interface (e.g. images, CSS, etc.).

**Additional notes:**
- Instantiating new tenant environments and their deployments are manually conducted by the operations team. All updates to settings, images, etc. are also manually deployed by the operations team.

- By using Azure DevOps with ARM templates, operations teams can automatically instantiate new environments and deploy the applications to them. For future releases, deployments can be automated and greatly simplified using Azure DevOps.

- MongoDB connection settings are currently stored in environment variables for each tenant to minimize issues introduced by typos. Because the application is under development, participants should suggest looking at Azure Key Vault for storing MongoDB connection strings.

- For the presentation, participants may wish to demonstrate an automated build and deployment via Azure DevOps.

## Application monitoring
Besides some basic logging from the application and the operating system, there's no real insights into how the application is performing. Additionally, {{company.short}} doesn't really have an idea of what an ideal response time is nor how the individual tenant sites compare.

All sites are given the same amount of resources, which results in some environments being overutilized and some being under utilized in terms of performance.  {{company.short}} realizes that, in some cases, system resources are being wasted while, in other cases, not enough resources have been allocated to their customers.  {{company.short}} feels that if they can establish a performance benchmark, then they can provision resources to better align to their customers' needs.

**Additional notes:**
- {{company.short}} has no current load testing nor any SLAs for response time.  {{company.short}} is interested in adding load testing to their testing and deployment pipelines, and is looking to Microsoft for help in SLA recommendations.

- Participants should explore ways that would allow the tenant environments to be somewhat dynamic. There are many ways to accomplish this&mdash;Web Application Services, load-balancing, containers, etc. But, participants should speak to this and propose a solution that encompasses dynamic architectures in order to communicate additional business value, especially, in terms of costs and performance.

## Tightly-coupled architecture
{{dirSoftware.name.first}} {{dirSoftware.name.last}} is interested in using containers, but the operations team is not. Containers would require additional training, which is not something the operations team currently has time for.  {{cio.name.first}} {{cio.name.last}} has heard about containers, but doesn't know enough about them.  {{cio.gender.upper}} would possibly consider something like Hyper-V containers.

**Additional notes:**
- Participants will need to make sure their architectures support {{company.short}}'s requirements for processes running under named user accounts. Participants could use AKS to host the front-end, custom-branded sites, but the _data_ would have to be serviced by Azure Functions within an Application Service Environment. AKS pods currently run under a system account. Capabilities are coming soon to run them under privileged accounts. Additionally, there's a library currently in beta that allows customers to create user or system assigned IDs and bind them to Kubernetes PODs (see ref. [Azure/aad-pod-identity](https://github.com/Azure/aad-pod-identity)).

- Another alternative to AKS and/or containers is using Azure storage with static file hosting.  If configured with Azure CDN premium from Verizon, Azure storage can support custom domain names with HTTPs. The static file hosting can serve the HTML, CSS, and custom scripts and images while making API calls to Azure Functions within an Application Service Environment. (see ref. [Azure docs](https://docs.microsoft.com/en-us/azure/storage/blobs/storage-https-custom-domain-cdn))

- If any containerization is proposed, participants should be able to discuss orchestration.

- The ideal solution would have the business logic, service, and data layers be _shared_ by all tenants in order to minimize the number of deployments. In this case, the only "one-off" deployments would be the custom-branded sites, themselves.

## Current objectives
Nothing to add here as far as clarity. Participants must seek to address technical concerns while continuing to deliver business value. They should be challenged to address each item in the list of goals with their proposed solutions.