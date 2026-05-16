export const buildValidCandidate = () => ({
  firstName: 'Ana',
  lastName: 'Lopez',
  email: 'ana.lopez@example.com',
  phone: '612345678',
  address: 'Calle Mayor 1',
  educations: [
    {
      institution: 'UPM',
      title: 'Informatica',
      startDate: '2018-09-01',
      endDate: '2022-06-30',
    },
  ],
  workExperiences: [
    {
      company: 'Tech Corp',
      position: 'Developer',
      description: 'Backend services',
      startDate: '2022-07-01',
      endDate: '2024-01-31',
    },
  ],
  cv: {
    filePath: 'uploads/cv-ana.pdf',
    fileType: 'application/pdf',
  },
});
