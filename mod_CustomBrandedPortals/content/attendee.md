## Overview
{{company.long}} is looking to migrate their financial portal sites.  These sites are custom-branded and used when delivering services in partnership with other enterprise customers. Through these portal sites, enterprise customers are able to resell {{comapny.short}}'s services, rebranding the services as their own.  All emails and other correspondence appear as if originating with the enterprise partner.  However, {{company.short}}'s subsystem is responsible for these capabilities; and, {{company.short}}'s back office provides all of the logistics and processing of sales and support.

## Current architecture
The custom-branded portal sites are currently hosted on-premises with the following topology and platform implementation:

- The websites are built with the MEAN stack (Mongo, Express, Angular, Node.js).
- They are running Node.js version 8.9.1.
- Websites and APIs are hosted on Ubuntu 16.04 servers.
- They are using multiple instances of MongoDB running on multiple, managed, dedicated clusters.

## Reporting
The partner administration portal exposes reports from {{company.short}}'s SSAS implemented within the data warehouse. All data is moved from the MongoDB partner databases into the data warehouse at regular intervals.  Reports are not dynamic and can become very stale periodically as they are only updated at scheduled times. 

Throughout the past few years, one-off modifications have been made to the reports as partners have requested. This has led to hundreds of reports now existing on the server, and managing these reports is very tedious. Still, partners continue asking for custom modifications.  Given the development team's current backlog, these modifications simply aren't priority and only happen when scope allows them.

## General deployment process
{{company.short}}'s {{dirSoftware.title}}, {{dirSoftware.name.first}} {{dirSoftware.name.last}}, has a team of 12 developers who handle all aspects of development, testing, and the necessary packaging (for deployment) of their portal sites. Due to customer demand, they have issues with the efficiency and reliability of their development and "DevOps" workflows.

When ready for release, a deployment is packaged into a compressed file and provided to the operations team.  It is the responsibility of the operations team to decompress the package, update any configuration settings, and install any necessary dependencies. All instructions are provided by the development team, and those instructions are expected to be complete and accurate. Releases are manually performed during the weekly maintenance window and could take anywhere from a few minutes to the entire window depending on the complexity of the release(s).

## Tenant deployments
Customers are considered "tenants" and each is treated as a unique deployment. All tenant deployments follow the same general deployment process as stated above and take place during the weekly maintenance window. 

The time it takes to onboard a new tenant, launch a new site for an existing tenant, and manage all the live tenants throughout the lifecycle is highly inefficient.  When the tenant creation and/or deployment process is executed, the following happens:

- Each tenant has a database in the MongoDB cluster with its own collections.
- A copy of the most recent functional codebase is taken and configured to point at the tenant database. This codebase includes functionality for the custom-branded website and an administrative site for entering content.
- Modifications to support the customer's styles, graphics, layout, and other custom requests are applied.
- The portal owner is given access to the admin site, where they have the ability to manage the content.
- The tenant's code (public portal and admin website) is deployed to new websites on the existing on-premises infrastructure.
- Once the portal site is live, the inevitable requests for changes to the website pages, styles, registration requirements, and any number of custom requests begin. These changes are applied during the maintenance windows by the operations team.

## Application monitoring
With the exception of some application logging at the individual site level, there's very little monitoring for workload and performance.  For this reason, every tenant, regardless of workload in terms of site visitation, is given the same amount of system resources for their installation.

Additionally, there's no system currently in place to help understand performance under specific levels of load.  Because of this, {{company.short}} cannot determine any levels of benchmarking for the core application, nor the individual tenant sites. Being able to establish a benchmark and then compare current operating performance of each site against that benchmark, along with ensuring that each site is operating within a reasonable SLA under a given load, would be ideal.

## Tightly-coupled architecture
One of the issues with the current codebase is that there are many dependencies across features.  Seemingly simple changes to an area of code introduce issues with layout, responsiveness, registration functionality, content refresh, and more.

Ideally, the core codebase should be refactored and implemented in a way that allows components (such as registration, email notifications, content, and configuration) to be cleanly separated from each other and from the front end. The goal is to minimize the scope of potential impact for a release, thereby reducing regressions.

## Current objectives
{{dirSoftware.name.first}} believes there will always be the need for custom copies of code for tenants who require one-off implementations. There's a feeling that containers may be a good solution to support {{company.short}}'s short-term DevOps and development agility needs, while also being the right direction once {{company.short}} reaches a larger multi-tenant application solution.

{{dirSoftware.name.first}} is looking to make improvements with the following goals in mind:

- Migrate the websites and MongoDB into the cloud
- Reduce regressions introduced in a single tenant when changes are made through the introduction of an SOC-type (Separation of Concerns) architecture
- Improve the DevOps lifecycle
- Increase visibility into system operations and health
- Provide partners with better reporting capabilities
