// 示例只读写模块内的演示数据。接入后端时从 @/common/api 引入 http。
import {
  createFeedbackResultMock,
  templateInfoMock,
  waitForDemoResponse,
} from '../common/mock-data';
import type { TemplateFeedback, TemplateFeedbackResult, TemplateInfo } from '../types/template';

/**
 * 获取模板基础信息
 */
export function fetchTemplateInfo() {
  return waitForDemoResponse<TemplateInfo>(templateInfoMock);
}

/**
 * 提交模板反馈
 */
export function submitTemplateFeedback(payload: TemplateFeedback) {
  return waitForDemoResponse<TemplateFeedbackResult>(createFeedbackResultMock(payload), 520);
}
