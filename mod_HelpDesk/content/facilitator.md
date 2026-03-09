## Objectives
**Technology Objectives**
- Azure Web Apps
- Application Insights
- Azure Application Service - Linux
- Azure MySQL
- Azure Automation
- Azure Monitor
- Log Analytics
- Bot Framework

**Job Task Objectives**  
_Application Development_
- 1.4 Identify the concepts of cloud architecture patterns and designs
- 1.5 Describe and justify end-to-end security and compliance based on customer industry, goals, and strategies
- 1.6 Describe concepts related to the benefits of using Azure for applications
- 2.2 Provide optimal solutions while removing any technical blockers and bringing new insights to the customer

_Infrastructure_
- 1.9 Design a monitoring strategy for the solution
- 2.2 Design for high availability
- 5.3 Configure and use Azure blob storage
- 5.4 Configure Azure files
- 6.1 Design a networking strategy
- 6.4 Integrate on-premises network with Azure virtual network
- 6.5 Configure network load balancing
- 7.1 Design a monitoring strategy for infrastructure
- 8.3 Manage Azure VM
- 8.5 Migrate servers
- 9.1 Establish Azure Automation

_Data_
- 1.1 Explain MS Data services
- 1.2 Examine MS Data services' position in the data landscape, including the offerings of competitors on-premises and in the cloud
- 1.3 Summarize non-proprietary data platform and integration concepts
- 1.4 Maintain knowledge of competitors' products and services, and what is happening in the space

## Overview
The help desk solution is part of a much larger PHP application.  However, only the help desk portion is being used. {{company.short}} purchased the application from a vendor in 2012. That vendor is no longer in business and {{company.short}} has no support options. 

{{company.short}} would prefer a new solution, but currently does not have the bandwidth to build or purchase one. {{company.short}} would like some options on "modernizing" the application as much as possible to help them be more efficient and better scale.

The application was written in PHP, but the source code is obfuscated and, therefore, cannot be modified. Any suggested improvements for the application would need to be "bolted on" to the application in its current state.  Additionally, these improvements should be re-usable as much as possible for any future solution.

There are a number of various users to the system. {{company.short}}'s help desk technicians use the system interally to provide assistance to partners, resellers, and end-users requesting support. Partners, resellers, and end-users have the ability to interact with the help desk system to open new tickets, view ticket statuses, etc.

**Additional notes:**
- Within Microsoft, open source is a new concept. Much too often architects hear technologies such as Perl, PHP, and JavaScript, and think open source.  However, just because it may be a language interpreted at runtime, the language does _not_ imply open source. Participants should be aware of this. The help desk solution is _not_ open source&mdash;it is a commercial, boxed product - and the source code has been obfuscated to prevent reverse engineering and illegal copying.

- {{company.short}} is open to a SaaS product such as Dynamics or ServiceNow, and these solutions are a possibility for the extended future. However, participants still must solve for current problems and feature requests in the near future.

- Participants may have a tendency to think of this solution as a simple lift-and-shift.  However, there are a number of technical challenges they must overcome as outlined below. Second, participants _must_ seek ways to drive business value.  Facilitators should challange partipants on the level of business value with each decision they've proposed.

## Current architecture
External users (partners, resellers, end-users, etc.) access the system via HTTPS. However, help desk technicians access the system from a device connected to the internal network as the application stores and exposes artifacts via UNC paths.  Current protocols for the paths are SMB and NFS.  Additionally, the application's configuration uses SMB paths heavily.  

The application settings were determined upon installation and cannot be changed. These references are hard-coded across the application and stored in a vast array of locations (e.g. filesystem, environment variables, database, etc.) so much so, that the configuration is very similar to that of SharePoint&mdash;there's not a single location to update settings. Any attempt to re-install the application _must_ use the same settings (with the exception of the database connection). Otherwise, the artifacts will no longer be accessible.

**Additional notes:**
- Ubuntu 12.04 support ended April 28, 2017. The lowest version "officially" supported for Azure is 14.04. Users are encouraged, however, to ugrade to 16.04 LTS.  The migration path from 12.04 to 16.04 is via 14.04.  Customers can continue using and receiving support for 12.04 through an Extended Service Maintenance ("ESM") agreement.  The ESM is purchased as part of the Ubuntu Advantage program. (see refs. [Azure 12.04 EOL](https://azure.microsoft.com/en-us/blog/ubuntu-12-04-precise-pangolin-nearing-end-of-life/); [Ubuntu Advantage](https://buy.ubuntu.com/)).

- MySql 5.6.8 support ended February 2018, extended support ends February 2021. Azure Database for MySQL server only supports version 5.6.39 or greater.  Therefore, any migration to Azure would require an update from the 5.6.8 release candidate to version 5.6.39. Because this is a release update and not even a minor version update, the update _should_ be applied successfully, but would still need to be tested.

- PHP 5.4 support ended July 10th, 2016. The lowest version of PHP that an Azure Web Application Service supports is 5.6.34. (see ref. [Azure PHP](https://azure.microsoft.com/en-us/updates/app-service-updating-php-to-latest-versions/)). {{company.short}} would need to attempt an upgrade of PHP to test compatibility of the help desk application prior to deploying to an App Service.

- The MySQL database is 100 GB total and is _not_ clustered. (NOTE: Minimum recommended system requirements for a clustered MySQL is 32GB of RAM per 50GB of data. Therefore, to support {{company.short}}'s database, a system with 64GB would be required.)  The business value of migrating the database to Azure is a fully-managed, scalable infrastructure.

- Artifacts are simply attachments that have been received via email or web form submission.  Artifacts may include images, audio, and documents like PDF. Total size of the artifacts referenced in the help desk application and accessed via NFS shares is approximately 649 GB.

- The application, under normal operations, consumes approximately 4-6 GB of RAM with processors idling around 20%. The memory consumption will gradually increase over time.  Upon reaching the 16GB limit, the application errors and fails with the resulting error code. Under heavy load, the memory consumption grows more rapidly.

- One possible point of business value is the introduction of Advanced Threat Protection for MySQL. This is only available in the paid tier of Azure Security Center.

## Application failure
The attendee's guide is pretty clear about the application failure.  {{company.short}} has no idea what the error means, but sees that the error is the last entry to the application logs prior to the machine becoming unresponsive.

**Additional notes:**
- The error is purely fictious and was created for this scenario. There is no such error that we know of; and, Google search returns no results for the error.

- Facilitators should stress that the operations team's workload is extremely heavy and any manual functions, like rebooting a VM, can slow them down tremeously.

- Participants should look at Azure Automation solutions for automatically rebooting the VM. The solutions could include Azure Monitor, Log Analytics, etc. coupled with Web Jobs or Functions to monitor for the error code and reboot the VM/application when necessary.

- Because the application is no longer under development, participants may choose to use VM scale sets. This is a possible solution, but the scale sets must be configured in such a way that won't allow them to scale infinitely and run indefinitely.  If the VMSS is set to scale when the RAM or CPU consumption hits a certain level, then {{company.short}} may find themselves in a situation with hundreds of VMs and, because of the massive scale, none have produced the error yet, resulting in massive charges.

## Current Objectives
Participants must provide solutions for the short-term and long-term.  The short-term solutions should look to leave the application as it is currently (with the exception of moving it to Azure), but implementing newer technologies to solve immediate technical problems while delivering business value.  Any solutions proposed for the future should take advantage of what's implemented in the short-term to elliminate any waste of time and resources.

**Additional notes:**
- Participants should be challenged to map a path from current to short-term to next five years in order to help {{company.short}} visualize the progression of proposed changes.

- Most potential solutioning has been covered in the preceeding notes. One additional thing that participants should consider is utilizing Application Insights and Log Analytics to identify the _best_ size for the Azure environment, whether that's a virtual machine or Azure Web Application Service, in order to minimize costs.

## Feature Requests
Refactoring the application would be essentially impossible because, as stated above, the source code is obfuscated. Therefore, {{company.short}} will need to leverage technologies that can work with the application in its current state until a new solution can be built or purchased.

There are two primary feature requests of the customer, but participants may find additional features to implement.  The requested features are: 1) interacting with customers and creating new tickets; and, 2) automating email responses from a non-managed account.

Participants are allowed to recommend other features, but {{company.short}} has identified the two requested features as the business's current biggest pain points.  Therefore, the participants should, at a minimum, propose a solution that addresses these two issues.

**Additional notes:**
- Capturing tickets could be accomplished a number of ways.  One way is using bots accompanied with AI to provide answers to predefined questions or referencing data from a knowledge base.  The bot can also engage sentiment analysis to escalate a request to a live agent.  The usage of bots can reduce the workload on live agents.

- There are also various ways to meet the outgoing email requirement.  One solution is a scheduled Web Job or Function that could monitor for updates to tickets in the MySQL database.  When a change is detected, an email message is placed on the Service Bus. This satisfies the zero-loss requirement.  An additional Function, triggered by the queued message, can be responsible for sending the email and discarding the message once it has been successfully processed.

- Sending the email can be accomplished using Office365 or an SMTP-relay service, such as SendGrid.  However, Office365 only allows 10,000 outgoing emails per account, per day.  Depending on the number of outgoing emails, this limit could present an issue.

- Participants may want to leverage other technologies to create business value. Some of these technologies may include, but are not limited to other cognitive services for expediting tickets, PowerApps or Xamarin coupled with API Management and Azure Functions for creating a mobile help desk application, and PowerBI for understanding various data points across tickets.