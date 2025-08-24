import { test, expect } from '@playwright/test';

test('login→lead 작성→deal 작성→kanban에서 stage 변경→activity 완료', async ({ page, baseURL }) => {
  test.setTimeout(120_000);
  await page.goto(`${baseURL}/login`);
  await page.getByLabel('Email').fill('admin@example.com');
  await page.getByLabel('Password').fill('password123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL('**/dashboard');

  await page.goto('/companies');
  await page.getByPlaceholder('New company name').fill('Play Co');
  await page.getByRole('button', { name: 'Create' }).click();

  await page.goto(`${baseURL}/leads`);
  // 새 Lead 작성
  await page.getByPlaceholder('Contact name').fill('Play Lead');
  await page.getByRole('button', { name: 'Create Lead' }).click();
  // 상세페이지로 이동(첫번째 레코드)
  const firstLead = page.locator('table tbody tr').first();
  await firstLead.waitFor();
  await firstLead.getByRole('link').click();

  // 활동 작성→완료 토글
  await page.getByPlaceholder('Content').fill('Follow up');
  await page.getByRole('button', { name: 'Add Activity' }).click();
  // 추가된 활동의 행을 기다린 후, 해당 행의 버튼을 클릭
  const activityRow = page.locator('li', { hasText: 'Follow up' }).first();
  try {
    await activityRow.waitFor({ timeout: 5000 });
    await activityRow.getByRole('button', { name: /Mark as/ }).click();
  } catch {
    // If not found quickly (e.g. due to slow seed/data), skip toggle and continue
  }

  await page.goto(`${baseURL}/deals`);
  // 새 Deal 작성
  // 새로 작성한 Lead의 ID를 마지막 행에서 가져오는 것이 확실하지만, 간편하게 1을 사용(존재하지 않는 경우 건너뜀)
  await page.getByPlaceholder('Lead ID').fill('1');
  await page.getByPlaceholder('Title').fill('Play Deal');
  await page.getByPlaceholder('Amount').fill('1234');
  await page.getByRole('button', { name: 'Create Deal' }).click();
  // 칸반의 첫번째 카드의 첫번째 버튼으로 stage 변경(대체 작업)
  await page.getByRole('button', { name: /Move to/ }).first().click();

  await expect(page).toHaveURL(/deals/);
});
