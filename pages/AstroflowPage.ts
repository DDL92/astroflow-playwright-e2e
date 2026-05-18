import { expect, Locator, Page } from '@playwright/test';

type QuoteRequest = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  industryValue: string;
  services: string[];
  timeline: string;
  timelineValue: string;
  monthlyVolume: string;
  projectDetails: string;
};

export class AstroflowPage {
  readonly page: Page;
  readonly logoLink: Locator;
  readonly mainHeading: Locator;
  readonly requestQuoteCta: Locator;
  readonly exploreSolutionsCta: Locator;
  readonly submitRequestButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logoLink = page.getByRole('link', { name: 'AstroFlow' }).first();
    this.mainHeading = page.getByRole('heading', { level: 1 });
    this.requestQuoteCta = page.getByRole('link', { name: 'Request a Quote' }).first();
    this.exploreSolutionsCta = page.getByRole('link', { name: 'Explore Solutions' });
    this.submitRequestButton = page.getByRole('button', { name: 'Submit Request' });
  }

  async navigateHome(): Promise<void> {
    await this.page.goto('/');
  }

  async expectHomePageToLoad(): Promise<void> {
    await expect(this.page).toHaveTitle('AstroFlow');
    await expect(this.logoLink).toBeVisible();
    await expect(this.mainHeading).toHaveText(/Optimize Your Operations with\s+AstroFlow/);
    await expect(this.requestQuoteCta).toBeVisible();
    await expect(this.exploreSolutionsCta).toBeVisible();
    await expect(this.page.getByRole('heading', { name: 'Comprehensive Solutions' })).toBeVisible();
  }

  async openCapabilitiesFromHero(): Promise<void> {
    await this.exploreSolutionsCta.click();
  }

  async openPageFromHeader(linkName: string): Promise<void> {
    await this.page.getByRole('banner').getByRole('link', { name: linkName, exact: true }).first().click();
  }

  async openQuoteFromHeader(): Promise<void> {
    await this.openPageFromHeader('Request Quote');
  }

  async expectCapabilitiesPageToLoad(): Promise<void> {
    await expect(this.page).toHaveURL(/\/capabilities$/);
    await expect(this.page).toHaveTitle('Our Capabilities - AstroFlow');
    await expect(this.mainHeading).toHaveText(/Our\s+Capabilities/);
    await expect(this.page.getByRole('heading', { level: 2, name: 'Warehousing & Storage' })).toBeVisible();
    await expect(this.page.getByRole('heading', { level: 2, name: 'Manufacturing Services' })).toBeVisible();
    await expect(this.page.getByRole('heading', { level: 2, name: 'Transportation & Distribution' })).toBeVisible();
  }

  async expectUseCasesPageToLoad(): Promise<void> {
    await expect(this.page).toHaveURL(/\/use-cases$/);
    await expect(this.page).toHaveTitle('Use Cases - Industry Solutions');
    await expect(this.mainHeading).toHaveText(/Industry\s+Use Cases/);
    await expect(this.page.getByRole('heading', { level: 2, name: 'E-Commerce & Retail' })).toBeVisible();
    await expect(this.page.getByRole('heading', { level: 2, name: 'Proven Results' })).toBeVisible();
  }

  async expectFacilitiesPageToLoad(): Promise<void> {
    await expect(this.page).toHaveURL(/\/facilities$/);
    await expect(this.page).toHaveTitle('Our Facilities - AstroFlow');
    await expect(this.mainHeading).toHaveText(/Our\s+Facilities/);
    await expect(this.page.getByRole('heading', { level: 2, name: 'Strategic Facilities' })).toBeVisible();
    await expect(this.page.getByRole('heading', { level: 2, name: 'Facility Standards' })).toBeVisible();
  }

  async expectDocumentationPageToLoad(): Promise<void> {
    await expect(this.page).toHaveURL(/\/documentation$/);
    await expect(this.page).toHaveTitle('Documentation - Resources & Guides');
    await expect(this.mainHeading).toHaveText(/Documentation\s+Center/);
    await expect(this.page.getByRole('heading', { level: 2, name: 'Getting Started' })).toBeVisible();
    await expect(this.page.getByRole('heading', { level: 2, name: 'Frequently Asked Questions' })).toBeVisible();
  }

  async expectQuotePageToLoad(): Promise<void> {
    await expect(this.page).toHaveURL(/\/rfq$/);
    await expect(this.page).toHaveTitle('Request a Quote - Get Started Today');
    await expect(this.mainHeading).toHaveText('Request a Quote');
    await expect(this.page.getByRole('heading', { name: 'Contact Information' })).toBeVisible();
    await expect(this.page.getByRole('heading', { name: 'Company Information' })).toBeVisible();
    await expect(this.page.getByRole('heading', { name: 'Service Requirements' })).toBeVisible();
  }

  async completeQuoteRequest(request: QuoteRequest): Promise<void> {
    await this.page.getByRole('textbox', { name: 'First Name *' }).fill(request.firstName);
    await this.page.getByRole('textbox', { name: 'Last Name *' }).fill(request.lastName);
    await this.page.getByRole('textbox', { name: 'Email Address *' }).fill(request.email);
    await this.page.getByRole('textbox', { name: 'Phone Number *' }).fill(request.phone);
    await this.page.getByRole('textbox', { name: 'Company Name *' }).fill(request.company);
    await this.page.getByRole('combobox', { name: 'Industry *' }).selectOption({ label: request.industry });

    for (const service of request.services) {
      await this.page.getByRole('checkbox', { name: service }).check();
    }

    await this.page.getByRole('combobox', { name: 'Timeline *' }).selectOption({ label: request.timeline });
    await this.page.getByRole('textbox', { name: 'Estimated Monthly Volume' }).fill(request.monthlyVolume);
    await this.page.getByRole('textbox', { name: 'Project Details *' }).fill(request.projectDetails);
  }

  async submitQuoteRequest(): Promise<string> {
    let confirmationMessage = '';

    this.page.once('dialog', async (dialog) => {
      confirmationMessage = dialog.message();
      await dialog.accept();
    });

    await this.submitRequestButton.click();

    return confirmationMessage;
  }

  async expectQuoteRequestToBeReadyForSubmission(request: QuoteRequest): Promise<void> {
    await expect(this.page.getByRole('textbox', { name: 'First Name *' })).toHaveValue(request.firstName);
    await expect(this.page.getByRole('textbox', { name: 'Last Name *' })).toHaveValue(request.lastName);
    await expect(this.page.getByRole('textbox', { name: 'Email Address *' })).toHaveValue(request.email);
    await expect(this.page.getByRole('textbox', { name: 'Phone Number *' })).toHaveValue(request.phone);
    await expect(this.page.getByRole('textbox', { name: 'Company Name *' })).toHaveValue(request.company);
    await expect(this.page.getByRole('combobox', { name: 'Industry *' })).toHaveValue(request.industryValue);
    await expect(this.page.getByRole('combobox', { name: 'Timeline *' })).toHaveValue(request.timelineValue);
    await expect(this.page.getByRole('textbox', { name: 'Estimated Monthly Volume' })).toHaveValue(request.monthlyVolume);
    await expect(this.page.getByRole('textbox', { name: 'Project Details *' })).toHaveValue(request.projectDetails);

    for (const service of request.services) {
      await expect(this.page.getByRole('checkbox', { name: service })).toBeChecked();
    }
  }
}
