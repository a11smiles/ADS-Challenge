## Overview
{{company.long}} uses a purchased, customer support solution that includes a help desk component. This solution allows the help desk technicians to service two types of external users &mdash; partners and direct customers.  Through this application, {{company.short}}'s support team can provide the necessary assistance to help external users resolve issues.

The support solution was purchased in 2012 from a now defunct vendor, and lacks any modern technologies. All ticket information must be manually entered by a help desk technician when an external user calls the support line. Any responses to partners and customers must be conducted via emails directly from the technician. This, unfortunately, creates the scenario where external users are able to directly email the support technicians instead of calling the support line. This results in additional stress for the technicians and delayed (or missed) responses to customer emails.  

## Current architecture
External users access the system via the Internet while {{company.short}} support technicians access the application from the internal network as the application exposes resources that can only be accessed via direct references (e.g. SMB, NFS, etc. for file sharing; and, hostname-only URIs). Unfortunately, these references are hard-coded across the application, the underlying system environment, and in the database. Any attempt to update to these references would prove futile. 

{{company.short}} has completed a cloud readiness assessment of the application and gathered the following information:
- help desk software is deployed on a single VM running a traditional LAMP stack (Linux, Apache, MySQL & PHP)
- The specific supporting systems are Linux Ubuntu 12.04 LTS (Precise Pangolin), Apache 2.4, MySQL 5.6.8 RC (100GB DB), and PHP 5.4.
- The VM is hosted on a VMware infrastructure using 8 vCPUs and 16GB of RAM. When asked about why the application required 8 vCPUs, the {{company.short}} operations team stated that, during busy periods, the server can get overloaded. They decided to scale up the VM to handle the load when needed.

## Application failure
The operations team stated there is constant downtime due to the web server not responding. When this happens, {{company.short}} is forced to manually reboot the VM.

Once the application reboots, the {{company.short}} operations team will check the error logs for any indication as to why this system lock occurs. Unfortunately, the error logs are very obscure.  But, every time this happens, the last entry in those logs contains an event code _OST98744_. This lock typically occurs every few weeks, but can be more often depending on utilization. 

Currently, {{company.short}} has no way to monitor the responsiveness of the application. The infrastruture team is alerted of this failure simply by email from a help desk technician. Then, the team member must immediately halt work in order to reboot the VM. The rebooting of the VM and the recycling of the web application result in an additional few minutes of downtime, forcing the help desk technicians and external customers to wait even longer. This also results in decreased efficiency of the operations team member. 

Executives decided to migrate their on-premises customer support systems into Microsoft Azure. The hope is that running the help desk application on Azure should enable {{company.short}} to lower costs while sustaining or even increasing availability of the application in its current state.

## Current objectives
The {{company.short}} operations team is overloaded; and, the manual reboots of the application detract from their overall efficiency and effectiveness in tackling their ever-growing backlog. The ideal solution would provide an automated approach for monitoring errors logs or the application itself, rebooting the system when necessary, and alerting the operations team when an error or reboot takes place.

Additionally, because the application is mission-critical, any suggested solution must be fault-tolerant and implement a highly available architecture. The users (help desk technicians, customers, and partners) must be able to submit and receive support requests while any reboots take place.  Any reboots should be transparent to these users.

Finally, because the server locks more frequently when application utilization increases, the proposed solution must be scalable in order to reduce locked states.

If possible, the above objectives must be accomplished using a VM with optimal operating requirements for the application.

## Feature requests
The help desk solution is very heavily used and, while a custom rewrite would be ideal, it is unrealistic for the immediate future. Therefore, {{company.short}} is seeking some help in identifying alternative approaches for interacting with external users and creating tickets within the current system.  Also, {{company.short}} needs a solution for automating responses from a non-managed account (e.g. "no-reply"). The responses may be from email, but {{company.short}} would like to see additional options. Regardless of the response solution(s), there should be a "zero-loss" of responses to customers.

Any features or technologies suggested should support a future custom rewrite of the help desk solution.  These suggestions &mdash; and possible implementations &mdash; should be viewed as "first steps" to modernization. Moreoever, {{company.short}} should be allowed to utilize them in the new solution without requiring too many changes of their current implementation. The goal is to minimize a "build now and trash later" approach.
