import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getCandidates(): {
        candidates: any[];
        total: number;
        available: number;
        unavailable: number;
    };
    candidateUpload(file: Express.Multer.File, body: {
        name: string;
        surname: string;
    }): {
        name: string;
        surname: string;
        seniority: string;
        years: number;
        availability: boolean;
    };
}
