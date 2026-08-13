// Parser logic for file uploads
export function parseFile(file: File, text: string) {
  // TODO: Implement CSV, Excel, PDF, JSON parsing
  // For now, return dummy data
  return {
    data: [
      { name: "John Doe", role: "Producer", percentage: 50 },
      { name: "Jane Smith", role: "Writer", percentage: 50 },
    ],
  };
}

export function loadSampleData(setParsedData: (data: any[]) => void) {
  setParsedData([
    { name: "John Doe", role: "Producer", percentage: 50 },
    { name: "Jane Smith", role: "Writer", percentage: 50 },
  ]);
}
