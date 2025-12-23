# Introduction

We are currently doing everything manually, where we are getting the production report for the previous day on email. We then have to spend most of that day selling and storing product and planing the next day.
We want to digitalize this process, so that we can make decisions per production batch to see if this will increase profit, reduce the amount of stored product and free up time for operators and supervisors to perform other tasks.

# Requirements:

## Functionality

We would like to be able to use the solution to do the following:
- View factory and plant details
- View production results, both recent and historical
- View financial results, both recent and historical
- Generate reports for historical production and historical results.
- Manually control production parameters for both factories and plants
- Manually perform post-production actions like sell, store and sell from storage

In addition, we would also like to look at the possibility of automating the responsibilites of the operator and supervisor in regards to controlling the factories/plants and making decisions for the post-production operations like sell, store and sell from storage.

## Role-based access
The solution requires you to be an authenticated user with the appropriate access role in order to view specific pages and perform specific actions.

The solution should support the following roles:

### Operator:
This role should be able to see the power plant and factory production information.
In addition, the role should be able to perform actions regarding a factory and power plant:
- turn plant/factory on and off
- set production rates
- set factory energy source
- set coal plant production capacity

When any of these operations are performed, an audit log of what action was performed and which operator performed it is required.

### Supervisor:
In addition to all the privileges of an Operator, this role should in addition be able to handle all actions regarding post-production actions:
- Set product sell price
- Sell product from production
- Add product to storage from production
- Sell product from storage

When any of these operations are performed, an audit log of what action was performed and which supervisor performed it is required.

### Manager
This role should have access to all financial data and historical production data.
- Generate reports for production results per plant/factory.
- Generate reports for financial results per plant/factory.
- Add new users to the system and assign them the appropriate role.

## Devices
The operators and supervisors perform their manual tasks from the control room on computers. With a new digital solution, we are considering using tablet/mobile so that they can be flexible and be able to perform other tasks in the factories/plants while still being able to perform the role-based actions.

The solution must therefore support:
- Computer
- Tablet / Mobile
