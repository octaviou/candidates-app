import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import * as XLSX from 'xlsx';

@Injectable()
export class AppService {
  
  getCandidates() {
    const dataDir = path.join(__dirname, '..', 'data');
    const jsonFilePath = path.join(dataDir, 'candidates.json');
    
    const candidates = this.loadCandidatesFromFile(jsonFilePath);
    
    // Calculate statistics
    const total = candidates.length;
    const available = candidates.filter(candidate => candidate.availability === true).length;
    const unavailable = total - available;
    
    return {
      candidates,
      total,
      available,
      unavailable
    };
  }
  
  private extractCandidate(file: Express.Multer.File): { seniority: string; years: number; availability: boolean } {
    // Parse Excel file from buffer
    const workbook = XLSX.read(file.buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0]; // Get first sheet
    const worksheet = workbook.Sheets[sheetName];
    
    // Convert to JSON
    const jsonData = XLSX.utils.sheet_to_json(worksheet);
    
    // Get the first row of data
    const firstRow = (jsonData[0] || {}) as any;
    
    const seniority = firstRow.Seniority || '';
    const yearsOfExperience = firstRow['Years Of Experience'] || 0;
    const availability = firstRow.Availability === true || firstRow.Availability === 1;
    
    console.log(firstRow);
    
    return {
      seniority: seniority,
      years: yearsOfExperience,
      availability: availability
    };
  }

  processCandidate(file: Express.Multer.File, name: string, surname: string): { name: string; surname: string; seniority: string; years: number; availability: boolean } {
    const extractedData = this.extractCandidate(file);
    
    const candidateData = {
      name: name || '',
      surname: surname || '',
      seniority: extractedData.seniority,
      years: extractedData.years,
      availability: extractedData.availability
    };

    // Store the combined data in a JSON file
    const dataDir = path.join(__dirname, '..', 'data');
    const jsonFilePath = path.join(dataDir, 'candidates.json');
    
    // Ensure data directory exists
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    
    const existingData = this.loadCandidatesFromFile(jsonFilePath);
    
    // Add new candidate with unique ID
    const newCandidate = {
      id: existingData.length + 1,
      ...candidateData
    };
    
    existingData.push(newCandidate);
    
    // Write updated data back to file
    fs.writeFileSync(jsonFilePath, JSON.stringify(existingData, null, 2));
    
    return candidateData;
  }

  private loadCandidatesFromFile(filePath: string): any[] {
    try {
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(fileContent);
      }
      return [];
    } catch (error) {
      console.error('Error loading candidates from file:', error);
      return [];
    }
  }
}
