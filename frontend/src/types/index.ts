export type PostStatus = 'draft' | 'scheduled' | 'published' | 'failed';

export interface Post {
  id: number;
  page_id: number;
  page_name?: string;
  idea: string;
  content: string;
  scheduled_at: string;
  status: PostStatus;
  created_at: string;
}

export interface FacebookPage {
  id: number;
  name: string;
  fb_page_id: string;
  access_token: string;
  active: boolean;
}

export interface AppSettings {
  site_name: string;
  site_password: string;
  ai_api_key: string;
  default_publish_time: string;
}
