export default async function handler(req, res) {
  const { number } = req.query;
  const apiKey = process.env.COMPANIES_HOUSE_API_KEY;

  if (!number) {
    return res.status(400).json({ error: 'Company number is required' });
  }

  const response = await fetch(`https://api.company-information.service.gov.uk/company/${number}`, {
    headers: {
      Authorization: 'Basic ' + Buffer.from(apiKey + ':').toString('base64'),
    },
  });

  if (!response.ok) {
    return res.status(response.status).json({ error: 'Failed to fetch data from Companies House' });
  }

  const data = await response.json();
  res.status(200).json(data);
}
