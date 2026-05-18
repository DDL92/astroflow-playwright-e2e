import { expect, test } from '@playwright/test';
import { AstroflowPage } from '../pages/AstroflowPage';

test.describe('AstroFlow E2E workflow', () => {
  test('user can explore solutions and request a quote', async ({ page }) => {
    // Arrange
    const astroflowPage = new AstroflowPage(page);
    const quoteRequest = {
      firstName: 'Daniel',
      lastName: 'De Leon',
      email: 'daniel.deleon@example.com',
      phone: '555-123-4567',
      company: 'Interview Logistics',
      industry: 'E-Commerce & Retail',
      industryValue: 'ecommerce',
      services: ['Warehousing & Storage', 'Transportation & Distribution', 'Technology Integration'],
      timeline: '1-3 months',
      timelineValue: '1-3-months',
      monthlyVolume: '10,000 units',
      projectDetails:
        'We need warehousing, inventory visibility, and regional distribution for a growing e-commerce operation.',
    };

    // Act
    await astroflowPage.navigateHome();

    // Assert
    await astroflowPage.expectHomePageToLoad();

    // Act
    await astroflowPage.openCapabilitiesFromHero();

    // Assert
    await astroflowPage.expectCapabilitiesPageToLoad();

    // Act
    await astroflowPage.openPageFromHeader('Use Cases');

    // Assert
    await astroflowPage.expectUseCasesPageToLoad();

    // Act
    await astroflowPage.openPageFromHeader('Facilities');

    // Assert
    await astroflowPage.expectFacilitiesPageToLoad();

    // Act
    await astroflowPage.openPageFromHeader('Documentation');

    // Assert
    await astroflowPage.expectDocumentationPageToLoad();

    // Act
    await astroflowPage.openQuoteFromHeader();

    // Assert
    await astroflowPage.expectQuotePageToLoad();

    // Act
    await astroflowPage.completeQuoteRequest(quoteRequest);

    // Assert
    await astroflowPage.expectQuoteRequestToBeReadyForSubmission(quoteRequest);

    // Act
    const confirmationMessage = await astroflowPage.submitQuoteRequest();

    // Assert
    expect(confirmationMessage).toBe('Thank you for your request! We will contact you within 24 hours.');
  });
});
