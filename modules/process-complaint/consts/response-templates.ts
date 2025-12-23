import { faker } from "@faker-js/faker";

export function getResponseTemplate1(formData: FormData): string {
  const name = formData.get("name") as string;
  const policy = faker.company.buzzPhrase();
  const form = `Form ${faker.number.int({
    min: 100,
    max: 999,
  })}-${faker.string.alpha({ length: 2, casing: "upper" })}`;
  const secondaryForm = `Form ${faker.number.int({
    min: 100,
    max: 999,
  })}-${faker.string.alpha({ length: 2, casing: "upper" })}`;

  return `Hi ${name}, we're sorry to hear about that experience. As a token of our appreciation for you reaching out, please enjoy this coupon for 0.00001% discount at any product offered by The Dancing Cat's Inn at Waterdeep (valid for the next 15 seconds on non-holiday season). Per ${policy}, you must fill out a new ${form} and ${secondaryForm} to confirm submission and filling from the first form. After that, please wait between 3 hours and 193 business days for our team to reach out. It could be less time, but Karen from Compliance deleted the entirety of our spreadsheet system and Ian from IT is busy repairing it. Until then, your ticket will be classified as "Non-Priority-Unless-Asmodeus-Decides-To-Visit-The-Earth-Plane". Thank you for trusting in Adventure Compliance Solutions!`;
}

export function getResponseTemplate2(): string {
  return `Unfortunately, at this moment we cannot process your complaint. Our office mascot, Grog the Dog, ate all of our arcane servers' cables. At this exact moment we have Mercer from IT, Julia from HR, Corey from accounting, Ana from compliance, 3 hyenas, 2 mind-flayers, three lvl 12 barbarians, and Grog the Dog from the apparently newly opened Destruction Department trying to solve the problem. We'll reach you by a Message cantrip once all servers are up and running again, so please make sure to wait at a 120 ft. radius distance maximum between 1 hour and 2 business weeks or you might lose your place at our complaint queue. Thank you for trusting in Adventure Compliance Solutions!`;
}

export function getResponseTemplate3(formData: FormData): string {
  const name = formData.get("name") as string;
  const policy = faker.company.buzzPhrase();
  const form = `Form ${faker.number.int({
    min: 100,
    max: 999,
  })}-${faker.string.alpha({ length: 2, casing: "upper" })}`;

  return `${name}, your complaint was received and sent to the processing queue. However, after our new-hire Josh the Intern took a first look at it, it seems that your complaint is not in compliance with ${policy}, which forbids us from taking any further action. If you have any issues with that decision, please fill 3 copies of ${form}, submit it to Janice on floor 12 in the 2nd circle of Hell and await our response. The thing is, Janice is on maternity leave. So... Good luck. Thank you for trusting in Adventure Compliance Solutions!`;
}

export function getResponseTemplate4(formData: FormData): string {
  const category = formData.get("category") as string;

  return `The complaint for ${category} has been acknowledged. After thoughtful consideration, our CEO personally intervened and decided that this outcome is not expected, but encouraged. That means there is nothing our department can do for you now besides recommending you personally to our corporate training number 12: dealing with the consequences of your actions and learning how to embrace other people's mistakes as a strength to better build YOUR own personality. The whole bootcamp costs 477 gold pieces; payment must be delivered to Little Elf Ed at accounting. Thank you for trusting in Adventure Compliance Solutions!`;
}

export function getResponseTemplate5(formData: FormData): string {
  const category = formData.get("category") as string;
  const form = `Form ${faker.number.int({
    min: 100,
    max: 999,
  })}-${faker.string.alpha({ length: 2, casing: "upper" })}`;

  return `Hello? Is this a real-time chat? I don't think so. So, my name is Bruce and I work in the weapons cleaning department. You know, adventurers leave their swords, axes, magical gauntlets etc here for polishing, cleaning and recharging. Pretty easy gig until everyone goes on a paid vacation and leaves ONE intern to handle most departments demands. Now, about this ${category}, that seems like a bummer. Sorry to hear that your experience has not been ideal. What I can do right now is give you a 1 gold piece gift card to use in any potion shop in the Material Plane in the next half-second and—oh, never mind, it just expired. Well, in that case please fill ${form} and deliver 17.4 signed and authenticated copies along with 3 gold pieces to pay the employees-on-vacation fee. Ask for Carmen from HR. If she says no, say that you know about how she steals people's lunch in the fridge; it works every time. Thank you for trusting in Adventure Compliance Solutions!`;
}

export function getResponseTemplate6(): string {
  return `Thank you for trusting in Adventure Compliance Solutions! While we're sorry that you had a sub-optimal experience, we're happy you felt miserable enough to come talk to us. Currently none of our staff is in the mood to process your complaint right now, but feel free to re-submit it in a more convenient time for us. Our form does NOT save any information so you'll have to type the whole thing again from scratch. This is by design to ensure you truly understand the situation with your dedicated heart and soul.`;
}

export function getResponseTemplate7(formData: FormData): string {
  const category = formData.get("category") as string;

  return `The complaint categorized as ${category} has been received by our internal team. After careful consideration by Lucas from administration, which is not responsible for this but wanted to give his opinion anyways, the outcome is aligned with the prospects of our beloved shareholders, so Adventure Compliance Solutions will knowingly do nothing on your behalf. Thank you for trusting in Adventure Compliance Solutions!`;
}

export function getResponseTemplate8(formData: FormData): string {
  const name = formData.get("name") as string;
  const offendingParty = formData.get("offendingParty") as string;

  return `Dear ${name}, thank you for submitting your complaint and trusting our system. That said, have you considered that maybe ${offendingParty} was just having a bad day? I'm sure you can sort this like adults over a nice meal. Thank you for trusting in Adventure Compliance Solutions!`;
}

export function getResponseTemplate9(): string {
  const form = `Form ${faker.number.int({
    min: 100,
    max: 999,
  })}-${faker.string.alpha({ length: 2, casing: "upper" })}`;

  return `The complaint was successfully received and is now processing. On further notice, please fill form ${form} and submit it to Cintia from legal to continue the process. Since this seems like a time-travel problem, the incident has been solved retroactively, and this timeline is about to be erased in the next few seconds. Thank you for trusting in Adventure Compliance Solutions!`;
}

export function getResponseTemplate10(formData: FormData): string {
  const name = formData.get("name") as string;
  const category = formData.get("category") as string;
  const form = `Form ${faker.number.int({
    min: 100,
    max: 999,
  })}-${faker.string.alpha({ length: 2, casing: "upper" })}`;

  return `Hello ${name}, your complaint regarding ${category} was briefly reviewed by executive leadership. While the outcome was determined to be sub-optimal, it was ultimately deemed inspirational. As such, no intervention will occur. You are encouraged to reflect on this experience using ${form}. Thank you for trusting in Adventure Compliance Solutions!`;
}

export function getResponseTemplate11(formData: FormData): string {
  const name = formData.get("name") as string;
  const category = formData.get("category") as string;
  const department = faker.commerce.department();
  const otherDepartment = faker.commerce.department();
  const policy = faker.company.buzzPhrase();
  const classification = faker.helpers.arrayElement([
    "Administratively Frozen",
    "Pending Indefinite Review",
    "Departmental Limbo",
    "Ownership Disputed",
    "Bureaucratic Stasis",
  ]);

  return `Hi ${name}, thank you for submitting your complaint regarding ${category}. Responsibility for this issue is currently disputed between ${department} and ${otherDepartment}, both of which have declined ownership. Per ${policy}, unresolved ownership results in administrative stasis. Accordingly, your complaint has been categorized as ${classification}. No further action will be taken until someone admits fault. Thank you for trusting in Adventure Compliance Solutions!`;
}

export function getResponseTemplate12(formData: FormData): string {
  const name = formData.get("name") as string;

  return `Dear ${name}, after careful analysis we came to the conclusion that this incident will NOT be resolved due to budget reasons. You see, Tony from IT recently used the company's credit card to purchase 30kg of laxatives to teach Carmen from HR to not steal other people's lunches, so we don't have the money to work on your issue. All remaining funds were allocated to a team of attorneys to prevent Carmen from suing our company, along with a box of crayons that I saw the other day on the street that looked really cool. Nevertheless, no further action will be performed. Thank you for trusting in Adventure Compliance Solutions!`;
}

export function getResponseTemplate13(formData: FormData): string {
  const offendingParty = formData.get("offendingParty") as string;

  return `We're very sorry to hear that ${offendingParty} made your adventuring experience not optimal. Unfortunately, addressing this incident would negatively impact our internal metrics, preventing us from getting a bonus at the end of the semester. Because of that, we decided to ignore your complaint and go on with our lives like nothing happened. We advise you to do the same. Thank you for trusting in Adventure Compliance Solutions!`;
}

export function getResponseTemplate14(formData: FormData): string {
  const category = formData.get("category") as string;
  const policy = faker.company.buzzPhrase();
  const otherPolicy = faker.company.buzzPhrase();

  return `This complaint was received and automatically archived in our system as ${category} of the highest priority. However, according to ${policy}, this incident must be resolved by the Extremely Urgent Matters Committee, which has not held a meeting in the last 666 years. Per ${otherPolicy}, decisions cannot be made in the absence of quorum or interest. Your complaint will remain pending until the committee remembers its purpose. Thank you for trusting in Adventure Compliance Solutions!`;
}

export function getResponseTemplate15(): string {
  return `Thank you for trusting in Adventure Compliance Solutions! Unfortunately, our legal team advised us to not find a solution for this compliance issue because it could get the company in legal problems. Best of luck!`;
}

export const RESPONSE_TEMPLATES: Array<(formData: FormData) => string> = [
  getResponseTemplate1,
  getResponseTemplate2,
  getResponseTemplate3,
  getResponseTemplate4,
  getResponseTemplate5,
  getResponseTemplate6,
  getResponseTemplate7,
  getResponseTemplate8,
  getResponseTemplate9,
  getResponseTemplate10,
  getResponseTemplate11,
  getResponseTemplate12,
  getResponseTemplate13,
  getResponseTemplate14,
  getResponseTemplate15,
];
