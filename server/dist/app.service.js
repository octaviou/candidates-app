"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppService = void 0;
const common_1 = require("@nestjs/common");
const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");
let AppService = class AppService {
    getCandidates() {
        const dataDir = path.join(__dirname, '..', 'data');
        const jsonFilePath = path.join(dataDir, 'candidates.json');
        const candidates = this.loadCandidatesFromFile(jsonFilePath);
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
    extractCandidate(file) {
        const workbook = XLSX.read(file.buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        const firstRow = (jsonData[0] || {});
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
    processCandidate(file, name, surname) {
        const extractedData = this.extractCandidate(file);
        const candidateData = {
            name: name || '',
            surname: surname || '',
            seniority: extractedData.seniority,
            years: extractedData.years,
            availability: extractedData.availability
        };
        const dataDir = path.join(__dirname, '..', 'data');
        const jsonFilePath = path.join(dataDir, 'candidates.json');
        if (!fs.existsSync(dataDir)) {
            fs.mkdirSync(dataDir, { recursive: true });
        }
        const existingData = this.loadCandidatesFromFile(jsonFilePath);
        const newCandidate = {
            id: existingData.length + 1,
            ...candidateData
        };
        existingData.push(newCandidate);
        fs.writeFileSync(jsonFilePath, JSON.stringify(existingData, null, 2));
        return candidateData;
    }
    loadCandidatesFromFile(filePath) {
        try {
            if (fs.existsSync(filePath)) {
                const fileContent = fs.readFileSync(filePath, 'utf8');
                return JSON.parse(fileContent);
            }
            return [];
        }
        catch (error) {
            console.error('Error loading candidates from file:', error);
            return [];
        }
    }
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)()
], AppService);
//# sourceMappingURL=app.service.js.map