export declare class AppService {
    getCandidates(): {
        candidates: any[];
        total: number;
        available: number;
        unavailable: number;
    };
    private extractCandidate;
    processCandidate(file: Express.Multer.File, name: string, surname: string): {
        name: string;
        surname: string;
        seniority: string;
        years: number;
        availability: boolean;
    };
    private loadCandidatesFromFile;
}
