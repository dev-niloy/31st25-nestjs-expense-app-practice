import { Injectable } from '@nestjs/common';
import { data, ReportType } from 'src/data';
import {
  CreateReportDto,
  ReportResponseDto,
  UpdateReportDto,
} from 'src/dtos/report.dto';
import { v4 as uuid } from 'uuid';

@Injectable()
export class ReportService {
  getAllReports(type: ReportType): ReportResponseDto[] {
    const reports = data.report.filter((report) => report.type === type);
    return reports.map((report) => new ReportResponseDto(report));
  }

  getReportById(type: ReportType, id: string): ReportResponseDto | undefined {
    const report = data.report.find(
      (report) => report.type === type && report.id === id,
    );
    if (!report) return;
    return new ReportResponseDto(report);
  }

  createReport(type: ReportType, payload: CreateReportDto): ReportResponseDto {
    const newReport = {
      id: uuid(),
      source: payload.source,
      amount: payload.amount,
      created_at: new Date(),
      updated_at: new Date(),
      type,
    };

    data.report.push(newReport);
    return new ReportResponseDto(newReport);
  }

  updateReport(
    type: ReportType,
    id: string,
    payload: UpdateReportDto,
  ): ReportResponseDto | undefined {
    const reportToUpdate = data.report
      .filter((report) => report.type === type)
      .find((report) => report.id === id);

    if (!reportToUpdate) return;

    const reportIndex = data.report.findIndex(
      (report) => report.id === reportToUpdate.id,
    );

    data.report[reportIndex] = {
      ...data.report[reportIndex],
      ...payload,
      updated_at: new Date(),
    };

    return new ReportResponseDto(data.report[reportIndex]);
  }

  deleteReport(type: ReportType, id: string): void {
    const reportIndex = data.report.findIndex(
      (report) => report.type === type && report.id === id,
    );

    if (reportIndex === -1) return;

    data.report.splice(reportIndex, 1);
  }
}
