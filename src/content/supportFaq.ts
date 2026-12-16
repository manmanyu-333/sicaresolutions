export type SupportFaq = {
  id: string;
  question: string;
  answer: string;
};

/**
 * Draft answers for Carolyn to review.
 * No dollar amounts. Support at Home began on 1 November 2025.
 */
export const supportFaqs: SupportFaq[] = [
  {
    id: "care-partner",
    question: "What does a Care Partner actually do?",
    answer:
      "A Care Partner is the person who stays with a family through the practical work of Support at Home. At Si Care that starts with the older person: what a good day looks like, who they trust, and what they would rather not change. We help you read the assessment, the classification and the budget, then put a team around those needs. Once services are underway we watch the schedule, the invoices and whether the fit still feels right. If something is off, we follow it up with the approved provider and the workers. We are not the organisation that holds the government funding. We coordinate the care, speak up when the plan needs to change, and stay available when a question comes up on an ordinary Tuesday.",
  },
  {
    id: "support-at-home-classifications",
    question: "Understanding Support at Home classifications and funding",
    answer:
      "Support at Home is the Australian government program that, from 1 November 2025, funds help for older people living at home. An assessment looks at what the person can manage and what they need help with. That assessment leads to a classification, and the classification sets the ongoing services budget. The money is not paid to the family as cash. An approved provider holds it and agrees with you how it will be spent. Separate funding can apply for assistive technology and home modifications, and that is not the same pool as everyday services. Letters from before November 2025 may still use an older program name. We can sit with you and read what you have been sent. We will not guess a dollar figure from a website.",
  },
  {
    id: "change-provider",
    question: "Can I change my aged care provider?",
    answer:
      "Yes. With Support at Home you can change the approved provider that holds your funding. It is your choice, and it does not have to become a dispute. Families usually move because the relationship has gone quiet, the workers keep changing, or the budget is hard to follow. In practice you tell the current provider, choose a new approved provider, and agree a start date so services are not left in a gap. Unspent funds are handled under the program rules. They do not vanish because you asked to move. Si Care is not the approved provider. We can talk through what a change involves, what to ask, and how to keep the carers who are already a good fit, where that is possible.",
  },
  {
    id: "unspent-funding",
    question: "What happens to my unspent funding?",
    answer:
      "A Support at Home budget is there to be used on care the person has been assessed as needing. If a period ends with money unspent, the government sets the rules for what can be carried forward and what happens to the rest. Those rules sit with your approved provider and Services Australia, not with a care manager’s preference. We will not put a percentage or a dollar cap on this page, because the notice you hold is the one that applies to you. What we will do is help you read the statement, notice if visits are being missed, and talk with the provider about using the funds for care that is already approved. If a line on the budget does not make sense, bring it to a chat and we will go through it with you.",
  },
  {
    id: "assistive-technology",
    question: "How do I access assistive technology and home modifications?",
    answer:
      "Support at Home can fund assistive technology and home modifications separately from everyday services. That might be a shower chair, a rail, a ramp, or other equipment that makes the house safer to keep living in. It usually starts with the need being identified, often by an assessment or a clinician such as an occupational therapist, and then a request through your approved provider. The categories and spending rules are not the same as the ongoing services budget. We do not list prices here. They change, and they depend on what has been prescribed for that person. If the house itself is getting in the way, tell us. We can help you work out who needs to assess it and how to ask for the funding.",
  },
  {
    id: "needs-increase",
    question: "What happens when my care needs increase?",
    answer:
      "Needs change. Someone may come home from hospital less steady, or a family may realise the current visits are no longer enough. Support at Home can be reassessed. You can contact My Aged Care on 1800 200 422 and ask for a review, and the approved provider can support that request with notes about what has changed at home. If a higher classification is approved, the ongoing budget increases. It is not instant, and it is not guaranteed. While you wait, we look at what can be rearranged inside the current plan so the person is not left unsafe. We also help with the practical follow-up: equipment, extra visits, and a clear record of what the family is seeing day to day.",
  },
  {
    id: "self-managed",
    question: "What is the difference between self-managed and fully managed care?",
    answer:
      "Under Support at Home, some people want to organise their own workers and invoices. Others want the approved provider to arrange the services. Self-managed care means the participant, or someone they trust, takes on more of the finding, booking and checking. Fully managed care means the provider does that coordination. There is also a middle path, where a family keeps a say in who walks through the door and a Care Partner handles the plan, the budget and the follow-up. Si Care works in that space. We are not the approved provider, and we do not hand you a list and step away. The right choice is the one the older person can live with. If we are not the right fit, we will say so.",
  },
  {
    id: "choose-workers",
    question: "Can I choose my own support workers?",
    answer:
      "Yes. The person receiving care should have a say in who comes into their home. You can ask for workers who speak a language used in the house, who understand a routine, or who are simply easy to be with. If you already trust someone, tell us. Where it is possible and safe, we would rather keep a good relationship than replace it. Support at Home still has rules. Workers need to be engaged in a way the approved provider can pay, and not every request can be met in every suburb. We will be honest about that. Our role is to match carefully, check how the visits feel, and change the team if it is not right.",
  },
];
