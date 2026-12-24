export type Story = {
  title: string;
  situation: string;
  response: string;
};

/** Illustrative operating stories. No client names or invented metrics. */
export const solutionListingStories: Story[] = [
  {
    title: "A specialist start",
    situation:
      "A team needs one chatbot, one pipeline, or one cloud landing zone.",
    response:
      "SDLT scopes that piece, ships it, and leaves a path to the next release.",
  },
  {
    title: "A joined-up programme",
    situation:
      "The decision, the application, and the platform are blocked together.",
    response:
      "SDLT sequences AI, embedded engineering, and cloud as one operating path.",
  },
  {
    title: "A stalled prototype",
    situation:
      "A demo exists, but nobody owns the data, the review point, or the run model.",
    response: "SDLT turns that prototype into a supervised workflow.",
  },
];

export const industryListingStories: Story[] = [
  {
    title: "A regulated queue",
    situation: "Control and speed have to coexist.",
    response:
      "SDLT starts with the accountable workflow, then adds data, assistance, and cloud foundations.",
  },
  {
    title: "A frontline operation",
    situation:
      "Staff time is lost to fragmented records and repetitive administration.",
    response: "SDLT builds the path staff can actually use.",
  },
  {
    title: "A product organisation",
    situation: "The roadmap is blocked by data, platform, or delivery capacity.",
    response: "SDLT embeds and leaves a system the product team can own.",
  },
];
