import type { NewsArticle } from '@/types/news';

export const newsArticles: NewsArticle[] = [
  {
    slug: 'galaxy-g7-launch-serbia',
    title: 'SOUTH Galaxy G7 Now Available in Serbia',
    excerpt:
      'We are excited to announce the availability of the new SOUTH Galaxy G7 IMU-RTK GNSS receiver in Serbia. This flagship receiver brings advanced tilt compensation technology to Serbian surveyors.',
    content: `
We are proud to announce that the SOUTH Galaxy G7, the latest flagship GNSS receiver from SOUTH, is now available through SOUTH Serbia.

## Key Features of the Galaxy G7

The Galaxy G7 represents a significant advancement in GNSS technology:

- **Advanced IMU Tilt Compensation**: Measure accurately at angles up to 60° without leveling the pole
- **1408 Channels**: Maximum satellite tracking for reliable positioning in challenging environments
- **Multi-Constellation**: Full support for GPS, GLONASS, BeiDou, Galileo, and regional systems
- **Built-in Connectivity**: Integrated 4G modem, WiFi, and Bluetooth for flexible communications

## Why Upgrade?

For surveying professionals looking to increase productivity, the Galaxy G7 offers:

1. Faster measurements with tilt compensation
2. More reliable RTK fixing in urban canyons
3. Longer battery life for all-day operation
4. Web-based remote configuration

## Availability

The Galaxy G7 is available now. Contact us for pricing and demonstrations.
    `,
    category: 'product',
    image: '/images/news/galaxy-g7-launch.jpg',
    date: '2025-12-15',
    author: 'SOUTH Serbia Team',
  },
  {
    slug: 'surveying-workshop-belgrade-2026',
    title: 'Professional Surveying Workshop - Belgrade, February 2026',
    excerpt:
      'Join us for a hands-on workshop covering the latest GNSS and total station technologies. Free registration for SOUTH customers.',
    content: `
SOUTH Serbia is organizing a professional development workshop for surveying professionals in Belgrade.

## Event Details

- **Date**: February 15-16, 2026
- **Location**: Belgrade, Serbia (venue TBA)
- **Duration**: 2 days
- **Cost**: Free for SOUTH customers, 50 EUR for others

## Workshop Program

### Day 1: GNSS Technologies
- Introduction to multi-constellation GNSS
- RTK setup and optimization
- IMU tilt compensation techniques
- Network RTK (NTRIP) configuration
- Hands-on field exercises

### Day 2: Total Stations & Integration
- Robotic total station operation
- Combined GNSS + TS workflows
- Data processing and export
- Troubleshooting common issues
- Q&A with technical experts

## Registration

Registration opens January 1, 2026. Space is limited to 30 participants.

Contact us to express your interest and receive registration information.
    `,
    category: 'event',
    image: '/images/news/workshop-2026.jpg',
    date: '2025-12-01',
    author: 'SOUTH Serbia Team',
  },
  {
    slug: 'new-service-center-capabilities',
    title: 'Expanded Service Center Capabilities',
    excerpt:
      'Our Belgrade service center has been upgraded with new calibration equipment, enabling faster turnaround times for repairs and calibrations.',
    content: `
We are pleased to announce significant upgrades to our service center in Belgrade.

## New Capabilities

Our service center now offers:

- **GNSS Calibration**: Full calibration of GNSS receivers with traceable standards
- **Total Station Collimation**: Precision adjustment and verification
- **Level Calibration**: Digital and optical level calibration
- **Express Service**: 48-hour turnaround for urgent repairs

## Certified Technicians

Our technicians have completed advanced training at SOUTH headquarters and are certified to service all current SOUTH products.

## Service Plans

We now offer annual service plans that include:

- Annual calibration
- Firmware updates
- Priority repair service
- Loaner equipment during repairs

Contact us to learn more about our service options.
    `,
    category: 'company',
    image: '/images/news/service-center.jpg',
    date: '2025-11-15',
    author: 'SOUTH Serbia Team',
  },
  {
    slug: 'drone-mapping-regulations-serbia-2026',
    title: 'Drone Mapping Regulations Update for Serbia 2026',
    excerpt:
      'An overview of the new drone regulations coming into effect in Serbia and how they affect professional mapping operations.',
    content: `
As drone technology becomes increasingly important for surveying and mapping, understanding regulations is essential.

## Key Changes for 2026

The new regulations include:

1. **Registration Requirements**: All drones over 250g must be registered
2. **Pilot Certification**: Commercial operators need specific certifications
3. **Operational Categories**: New risk-based categories for operations
4. **Airspace Authorization**: Streamlined process for survey operations

## Impact on Surveying

For professional mapping operations:

- Most survey drones fall into the "Specific" category
- Operations require prior authorization
- Standard scenarios may apply for routine surveys
- Insurance requirements are clearly defined

## How We Can Help

SOUTH Serbia can assist with:

- Selecting compliant equipment
- Understanding operational requirements
- Documentation for authorization applications
- Training for regulatory compliance

Contact us for guidance on compliant drone mapping solutions.
    `,
    category: 'industry',
    image: '/images/news/drone-regulations.jpg',
    date: '2025-10-20',
    author: 'SOUTH Serbia Team',
  },
  {
    slug: 'infrastructure-project-success',
    title: 'SOUTH Equipment Powers Major Infrastructure Project',
    excerpt:
      'A case study on how SOUTH GNSS and total station equipment supported a major highway construction project in Serbia.',
    content: `
We are proud to share a success story from one of Serbia's major infrastructure projects.

## The Challenge

The project involved:
- 50 km of new highway construction
- Complex terrain with limited GNSS visibility
- Tight construction tolerances
- Demanding timeline

## The Solution

The contractor selected SOUTH equipment:

- **Galaxy G7 GNSS Receivers**: For control point establishment and machine guidance
- **N7 Robotic Total Stations**: For precise stakeout and as-built surveys
- **H6 Controllers**: For integrated data collection

## Results

The project achieved:

- 30% faster survey operations compared to previous methods
- Millimeter-level accuracy for critical structures
- Seamless integration with design software
- Zero equipment downtime

## Customer Feedback

"The SOUTH equipment exceeded our expectations. The local support from SOUTH Serbia was instrumental in our success." - Project Survey Manager

Contact us to discuss how SOUTH can support your next project.
    `,
    category: 'industry',
    image: '/images/news/infrastructure-project.jpg',
    date: '2025-09-15',
    author: 'SOUTH Serbia Team',
  },
];

export function getNewsArticleBySlug(slug: string): NewsArticle | undefined {
  return newsArticles.find((a) => a.slug === slug);
}

export function getLatestNews(count: number = 5): NewsArticle[] {
  return [...newsArticles]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
}

export function getNewsByCategory(category: string): NewsArticle[] {
  if (category === 'all' || !category) return newsArticles;
  return newsArticles.filter((a) => a.category === category);
}
