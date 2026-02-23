import http from './http'

export interface SelectListItem {
   value: string
   text: string
}

export interface ProgramEntryOptions {
   prgOnAirTypeOption: SelectListItem[]
   prgCategoryOption: SelectListItem[]
   prgCategoryNBCTOption: SelectListItem[]
   stationOption: SelectListItem[]
}

export interface ProgramSearchRequest {
   station: string
   year: string
   prgName?: string
   prgNameOnAir?: string
   prgCode?: string
   prgConId: string
   prgOnAirType: string
   prgCategory: string
   prgCateNbctId: string
   displayStart: number
   displayLength: number
   sortIndex: number
   sortDirection: string
}

export interface ProgramEntryData {
   checkPrgMonthly: boolean
   checkRerun: boolean
   checkContent: boolean
   prgId: number
   prgName: string
   prgNameOnAir: string
   prgNameOrder: string
   prgCode: string
   stationName: string
   prgCateName: string
   prgCateNbctName: string
   dateCreate: string
   dateCreateHide: string
   prgConName: string
   isSync: boolean
   prgOnAirTypeName: string
}

export interface ProgramMonthlyDetail {
   timeOnAir: string
   dayOnAir: string
   dateOnAir: string
}

export interface RerunDetail {
   prgCode: string
   prgName: string
}

export interface MediaContentDetail {
   prgMediaContenCode: string
   prgName: string
}

export const programEntryService = {
   async getProgramEntryOption(): Promise<ProgramEntryOptions> {
      const response = await http.get<ProgramEntryOptions>('/ProgramEntry/GetProgramEntryOption')
      return response.data
   },

   async searchProgramEntries(request: ProgramSearchRequest): Promise<ProgramEntryData[]> {
      const response = await http.post<ProgramEntryData[]>(
         '/ProgramEntry/GetDataTableJson',
         request,
      )
      return response.data
   },

   async getProgramMonthlyDetail(prgId: number): Promise<ProgramMonthlyDetail[]> {
      const response = await http.get<ProgramMonthlyDetail[]>(
         `/ProgramEntry/GetShowProgramMonthly?prgId=${prgId}`,
      )
      return response.data
   },

   async getRerunDetail(prgId: number): Promise<RerunDetail[]> {
      const response = await http.get<RerunDetail[]>(
         `/ProgramEntry/GetShowRerunDetail?prgId=${prgId}`,
      )
      return response.data
   },

   async getMediaContentDetail(prgId: number): Promise<MediaContentDetail[]> {
      const response = await http.get<MediaContentDetail[]>(
         `/ProgramEntry/GetShowProgramMediaContent?prgId=${prgId}`,
      )
      return response.data
   },
}
