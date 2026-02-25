export interface Bond {
  cusip: string;
  issuer: string;
  type: 'Treasury' | 'Corporate' | 'Municipal';
  coupon: number;
  maturityDate: string;
  ytm: number;
  price: number;
  rating: string;
  sector: string;
  faceValue: number;
  frequency: number; // payments per year
}

export const mockBonds: Bond[] = [
  // Treasuries
  { cusip: '912797KR1', issuer: 'US Treasury', type: 'Treasury', coupon: 0, maturityDate: '2026-05-15', ytm: 4.85, price: 97.12, rating: 'AAA', sector: 'Government', faceValue: 1000, frequency: 0 },
  { cusip: '912797LS8', issuer: 'US Treasury', type: 'Treasury', coupon: 0, maturityDate: '2026-08-20', ytm: 4.78, price: 96.45, rating: 'AAA', sector: 'Government', faceValue: 1000, frequency: 0 },
  { cusip: '91282CJK3', issuer: 'US Treasury', type: 'Treasury', coupon: 4.25, maturityDate: '2027-03-31', ytm: 4.35, price: 99.72, rating: 'AAA', sector: 'Government', faceValue: 1000, frequency: 2 },
  { cusip: '91282CLP1', issuer: 'US Treasury', type: 'Treasury', coupon: 4.50, maturityDate: '2028-06-30', ytm: 4.28, price: 100.54, rating: 'AAA', sector: 'Government', faceValue: 1000, frequency: 2 },
  { cusip: '91282CMN5', issuer: 'US Treasury', type: 'Treasury', coupon: 4.125, maturityDate: '2029-12-15', ytm: 4.22, price: 99.65, rating: 'AAA', sector: 'Government', faceValue: 1000, frequency: 2 },
  { cusip: '91282CNQ7', issuer: 'US Treasury', type: 'Treasury', coupon: 4.375, maturityDate: '2031-02-15', ytm: 4.30, price: 100.38, rating: 'AAA', sector: 'Government', faceValue: 1000, frequency: 2 },
  { cusip: '912810TM0', issuer: 'US Treasury', type: 'Treasury', coupon: 4.625, maturityDate: '2034-05-15', ytm: 4.45, price: 101.42, rating: 'AAA', sector: 'Government', faceValue: 1000, frequency: 2 },
  { cusip: '912810TV0', issuer: 'US Treasury', type: 'Treasury', coupon: 4.75, maturityDate: '2044-11-15', ytm: 4.68, price: 101.25, rating: 'AAA', sector: 'Government', faceValue: 1000, frequency: 2 },
  { cusip: '912810TW8', issuer: 'US Treasury', type: 'Treasury', coupon: 4.875, maturityDate: '2054-11-15', ytm: 4.72, price: 102.85, rating: 'AAA', sector: 'Government', faceValue: 1000, frequency: 2 },
  { cusip: '91282CKJ4', issuer: 'US Treasury', type: 'Treasury', coupon: 3.875, maturityDate: '2026-11-30', ytm: 4.42, price: 99.15, rating: 'AAA', sector: 'Government', faceValue: 1000, frequency: 2 },
  // Corporate - Technology
  { cusip: '037833DX7', issuer: 'Apple Inc', type: 'Corporate', coupon: 3.85, maturityDate: '2028-05-04', ytm: 4.52, price: 98.45, rating: 'AA+', sector: 'Technology', faceValue: 1000, frequency: 2 },
  { cusip: '594918BW3', issuer: 'Microsoft Corp', type: 'Corporate', coupon: 3.50, maturityDate: '2029-02-12', ytm: 4.38, price: 97.35, rating: 'AAA', sector: 'Technology', faceValue: 1000, frequency: 2 },
  { cusip: '02079KAJ0', issuer: 'Alphabet Inc', type: 'Corporate', coupon: 3.375, maturityDate: '2030-02-25', ytm: 4.45, price: 96.12, rating: 'AA+', sector: 'Technology', faceValue: 1000, frequency: 2 },
  { cusip: '458140BM5', issuer: 'Intel Corp', type: 'Corporate', coupon: 5.20, maturityDate: '2033-02-10', ytm: 5.85, price: 95.72, rating: 'A-', sector: 'Technology', faceValue: 1000, frequency: 2 },
  { cusip: '68389XCC4', issuer: 'Oracle Corp', type: 'Corporate', coupon: 4.90, maturityDate: '2031-04-01', ytm: 5.15, price: 98.75, rating: 'BBB+', sector: 'Technology', faceValue: 1000, frequency: 2 },
  // Corporate - Financials
  { cusip: '46625HRU0', issuer: 'JPMorgan Chase', type: 'Corporate', coupon: 5.04, maturityDate: '2028-01-28', ytm: 4.82, price: 100.45, rating: 'A+', sector: 'Financials', faceValue: 1000, frequency: 2 },
  { cusip: '06051GLS0', issuer: 'Bank of America', type: 'Corporate', coupon: 5.20, maturityDate: '2029-06-01', ytm: 5.05, price: 100.52, rating: 'A', sector: 'Financials', faceValue: 1000, frequency: 2 },
  { cusip: '172967MU0', issuer: 'Citigroup Inc', type: 'Corporate', coupon: 5.50, maturityDate: '2030-09-15', ytm: 5.35, price: 100.72, rating: 'A-', sector: 'Financials', faceValue: 1000, frequency: 2 },
  { cusip: '38141GYR5', issuer: 'Goldman Sachs', type: 'Corporate', coupon: 5.15, maturityDate: '2029-03-15', ytm: 5.02, price: 100.38, rating: 'A+', sector: 'Financials', faceValue: 1000, frequency: 2 },
  { cusip: '61747YEQ3', issuer: 'Morgan Stanley', type: 'Corporate', coupon: 5.30, maturityDate: '2031-01-20', ytm: 5.18, price: 100.58, rating: 'A', sector: 'Financials', faceValue: 1000, frequency: 2 },
  { cusip: '949746SA7', issuer: 'Wells Fargo', type: 'Corporate', coupon: 5.10, maturityDate: '2028-07-15', ytm: 4.92, price: 100.42, rating: 'A', sector: 'Financials', faceValue: 1000, frequency: 2 },
  // Corporate - Healthcare
  { cusip: '478160CQ4', issuer: 'Johnson & Johnson', type: 'Corporate', coupon: 3.40, maturityDate: '2029-01-15', ytm: 4.15, price: 97.85, rating: 'AAA', sector: 'Healthcare', faceValue: 1000, frequency: 2 },
  { cusip: '58933YBC3', issuer: 'Merck & Co', type: 'Corporate', coupon: 4.15, maturityDate: '2030-05-18', ytm: 4.55, price: 98.55, rating: 'A+', sector: 'Healthcare', faceValue: 1000, frequency: 2 },
  { cusip: '717081ET5', issuer: 'Pfizer Inc', type: 'Corporate', coupon: 4.75, maturityDate: '2029-05-19', ytm: 4.95, price: 99.38, rating: 'A', sector: 'Healthcare', faceValue: 1000, frequency: 2 },
  { cusip: '002824BH5', issuer: 'AbbVie Inc', type: 'Corporate', coupon: 4.80, maturityDate: '2032-03-15', ytm: 5.10, price: 98.42, rating: 'A-', sector: 'Healthcare', faceValue: 1000, frequency: 2 },
  { cusip: '91324PEF9', issuer: 'UnitedHealth Group', type: 'Corporate', coupon: 4.45, maturityDate: '2031-04-15', ytm: 4.72, price: 98.85, rating: 'A+', sector: 'Healthcare', faceValue: 1000, frequency: 2 },
  // Corporate - Energy
  { cusip: '30231GAV4', issuer: 'Exxon Mobil', type: 'Corporate', coupon: 4.15, maturityDate: '2030-03-15', ytm: 4.45, price: 98.82, rating: 'AA-', sector: 'Energy', faceValue: 1000, frequency: 2 },
  { cusip: '166764BV7', issuer: 'Chevron Corp', type: 'Corporate', coupon: 3.90, maturityDate: '2029-05-11', ytm: 4.28, price: 98.95, rating: 'AA-', sector: 'Energy', faceValue: 1000, frequency: 2 },
  { cusip: '191216CL2', issuer: 'ConocoPhillips', type: 'Corporate', coupon: 4.30, maturityDate: '2031-08-15', ytm: 4.65, price: 98.35, rating: 'A', sector: 'Energy', faceValue: 1000, frequency: 2 },
  { cusip: '345370CY1', issuer: 'Ford Motor Co', type: 'Corporate', coupon: 6.10, maturityDate: '2032-08-19', ytm: 6.45, price: 98.15, rating: 'BB+', sector: 'Automotive', faceValue: 1000, frequency: 2 },
  { cusip: '369604BV3', issuer: 'General Motors', type: 'Corporate', coupon: 5.95, maturityDate: '2031-10-15', ytm: 6.20, price: 98.72, rating: 'BBB', sector: 'Automotive', faceValue: 1000, frequency: 2 },
  // Corporate - Consumer
  { cusip: '742718FR2', issuer: 'Procter & Gamble', type: 'Corporate', coupon: 3.55, maturityDate: '2028-10-25', ytm: 4.10, price: 98.65, rating: 'AA-', sector: 'Consumer Staples', faceValue: 1000, frequency: 2 },
  { cusip: '191216DK3', issuer: 'Coca-Cola Co', type: 'Corporate', coupon: 3.45, maturityDate: '2030-03-25', ytm: 4.18, price: 97.42, rating: 'A+', sector: 'Consumer Staples', faceValue: 1000, frequency: 2 },
  { cusip: '713448FC6', issuer: 'PepsiCo Inc', type: 'Corporate', coupon: 3.60, maturityDate: '2029-02-18', ytm: 4.22, price: 98.15, rating: 'A+', sector: 'Consumer Staples', faceValue: 1000, frequency: 2 },
  { cusip: '931142ES4', issuer: 'Walmart Inc', type: 'Corporate', coupon: 3.70, maturityDate: '2028-06-26', ytm: 4.05, price: 99.18, rating: 'AA', sector: 'Consumer Staples', faceValue: 1000, frequency: 2 },
  { cusip: '023135BZ0', issuer: 'Amazon.com', type: 'Corporate', coupon: 4.05, maturityDate: '2032-04-13', ytm: 4.42, price: 98.15, rating: 'AA', sector: 'Technology', faceValue: 1000, frequency: 2 },
  // Corporate - Telecom/Media
  { cusip: '92343VFS6', issuer: 'Verizon Comm', type: 'Corporate', coupon: 4.52, maturityDate: '2030-09-15', ytm: 5.05, price: 97.85, rating: 'BBB+', sector: 'Telecom', faceValue: 1000, frequency: 2 },
  { cusip: '00206RML1', issuer: 'AT&T Inc', type: 'Corporate', coupon: 4.85, maturityDate: '2031-03-01', ytm: 5.25, price: 98.12, rating: 'BBB', sector: 'Telecom', faceValue: 1000, frequency: 2 },
  { cusip: '254687FN6', issuer: 'Walt Disney Co', type: 'Corporate', coupon: 4.15, maturityDate: '2031-08-30', ytm: 4.65, price: 97.85, rating: 'A-', sector: 'Media', faceValue: 1000, frequency: 2 },
  { cusip: '631103AS2', issuer: 'Netflix Inc', type: 'Corporate', coupon: 5.375, maturityDate: '2029-11-15', ytm: 5.15, price: 100.72, rating: 'BBB+', sector: 'Media', faceValue: 1000, frequency: 2 },
  // Municipal
  { cusip: '13063DRK8', issuer: 'California GO', type: 'Municipal', coupon: 5.00, maturityDate: '2034-04-01', ytm: 3.85, price: 108.75, rating: 'AA-', sector: 'General Obligation', faceValue: 5000, frequency: 2 },
  { cusip: '64966MKC5', issuer: 'New York City GO', type: 'Municipal', coupon: 5.25, maturityDate: '2033-08-01', ytm: 3.72, price: 110.25, rating: 'AA', sector: 'General Obligation', faceValue: 5000, frequency: 2 },
  { cusip: '882724QK2', issuer: 'Texas Water Dev', type: 'Municipal', coupon: 4.50, maturityDate: '2031-06-01', ytm: 3.45, price: 105.42, rating: 'AAA', sector: 'Revenue', faceValue: 5000, frequency: 2 },
  { cusip: '574193SL5', issuer: 'Massachusetts GO', type: 'Municipal', coupon: 4.75, maturityDate: '2032-01-01', ytm: 3.55, price: 107.15, rating: 'AA+', sector: 'General Obligation', faceValue: 5000, frequency: 2 },
  { cusip: '341150QE3', issuer: 'Florida Board of Ed', type: 'Municipal', coupon: 4.25, maturityDate: '2030-07-01', ytm: 3.38, price: 104.25, rating: 'AAA', sector: 'Revenue', faceValue: 5000, frequency: 2 },
  { cusip: '209111LM7', issuer: 'Connecticut GO', type: 'Municipal', coupon: 5.50, maturityDate: '2035-03-15', ytm: 4.15, price: 110.85, rating: 'A+', sector: 'General Obligation', faceValue: 5000, frequency: 2 },
  { cusip: '445790HY5', issuer: 'Illinois GO', type: 'Municipal', coupon: 5.75, maturityDate: '2033-12-01', ytm: 4.85, price: 107.25, rating: 'BBB+', sector: 'General Obligation', faceValue: 5000, frequency: 2 },
  { cusip: '661642EM3', issuer: 'NJ Turnpike Auth', type: 'Municipal', coupon: 5.00, maturityDate: '2035-01-01', ytm: 3.92, price: 109.15, rating: 'A+', sector: 'Revenue', faceValue: 5000, frequency: 2 },
  { cusip: '592647KL8', issuer: 'Michigan State GO', type: 'Municipal', coupon: 4.80, maturityDate: '2031-11-01', ytm: 3.65, price: 106.35, rating: 'AA-', sector: 'General Obligation', faceValue: 5000, frequency: 2 },
  { cusip: '697284HN4', issuer: 'PA Turnpike Comm', type: 'Municipal', coupon: 5.25, maturityDate: '2034-06-01', ytm: 4.05, price: 109.72, rating: 'A+', sector: 'Revenue', faceValue: 5000, frequency: 2 },
  // High Yield Corporate
  { cusip: '345370CZ8', issuer: 'Ford Motor Credit', type: 'Corporate', coupon: 6.80, maturityDate: '2030-11-07', ytm: 7.15, price: 98.35, rating: 'BB+', sector: 'Automotive', faceValue: 1000, frequency: 2 },
  { cusip: '125523CN4', issuer: 'CCO Holdings', type: 'Corporate', coupon: 5.375, maturityDate: '2029-06-01', ytm: 6.85, price: 95.25, rating: 'BB+', sector: 'Telecom', faceValue: 1000, frequency: 2 },
  { cusip: '29444UBH8', issuer: 'EQT Corp', type: 'Corporate', coupon: 5.75, maturityDate: '2030-02-01', ytm: 5.95, price: 99.15, rating: 'BBB-', sector: 'Energy', faceValue: 1000, frequency: 2 },
  { cusip: '548661EA4', issuer: 'Lumen Technologies', type: 'Corporate', coupon: 7.60, maturityDate: '2028-09-15', ytm: 9.25, price: 95.42, rating: 'B', sector: 'Telecom', faceValue: 1000, frequency: 2 },
  { cusip: '225447AJ7', issuer: 'Crown Castle', type: 'Corporate', coupon: 5.10, maturityDate: '2033-05-01', ytm: 5.45, price: 97.85, rating: 'BBB+', sector: 'Real Estate', faceValue: 1000, frequency: 2 },
];
