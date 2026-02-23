import http from './http'

export interface LoginRequest {
   username: string
   password: string
}

export interface UserInfo {
   pbmsUserId: number;
   cmpId?: number;
   companyName?: string;
   usertypeId: number;
   username: string;
   firstName: string;
   lastName?: string;
   nickname?: string;
   email?: string;
   positionName?: string;
}

export interface LoginResponse {
   token: string;
   refreshToken: string;
   userId: number;
   username: string;
   firstName: string;
   lastName?: string;
   nickname?: string;
   email?: string;
   positionName?: string;
   usertypeId: number;
   cmpId?: number;
   companyName?: string;
   expiresAt: string;
}

export interface VerifyTokenResponse {
   valid: boolean
   userId: string
   username: string
}

export interface ProfileResponse {
   userId: number
   username: string
   firstName: string
   lastName?: string
   nickname?: string
   email?: string
   phone?: string
   mobile?: string
   positionName?: string
   usertypeId: number
   cmpId?: number
}

export interface LogoutResponse {
   message: string
   userId: string
   username: string
   logoutAt: string
}

export interface MenuWithPermissionDto {
   // ข้อมูลสำหรับ frontend (ตาม interface MenuItem)
   title: string
   icon?: string
   route?: string
   children?: MenuWithPermissionDto[]
   open?: boolean

   // ข้อมูลเพิ่มเติมสำหรับระบบ
   menuId: number
   moduleId: number
   menuCode: string
   childCode?: string
   parentId: number
   ord: number
   isModule: boolean

   // Permission
   canview: number
   canadd: number
   canedit: number
   candelete: number
   canprint: number
   canexport: number
}

export const authService = {
   login(credentials: LoginRequest) {
      return http.post<LoginResponse>('/auth/login', credentials)
   },

   logout() {
      return http.post<LogoutResponse>('/auth/logout')
   },

   verifyToken() {
      return http.get<VerifyTokenResponse>('/auth/verifytoken')
   },

   getProfile() {
      return http.get<ProfileResponse>('/auth/getprofile')
   },

   getMenus() {
      return http.get<MenuWithPermissionDto[]>('/auth/getmenus')
   },
}
