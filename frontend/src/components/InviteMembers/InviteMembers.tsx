import { CircleAlert } from '@signozhq/icons';
import { Callout } from '@signozhq/ui/callout';
import { Typography } from '@signozhq/ui/typography';
import cx from 'classnames';
import RolesSelect from 'components/RolesSelect/RolesSelect';

import styles from './InviteMembers.module.scss';
import { InviteMembersProps } from './types';
import { useInviteMembers } from './useInviteMembers';

function InviteMembers({
	className,
	emailPlaceholder = 'e.g. john@signoz.io, alice@signoz.io',
	showHeader = true,
	onSuccess,
	onPartialSuccess,
	onAllFailed,
	renderFooter,
}: InviteMembersProps): JSX.Element {
	const {
		emailsText,
		setEmailsText,
		globalRoleIds,
		setGlobalRoleIds,
		hasInvalidEmails,
		hasInvalidRoles,
		isSubmitting,
		inviteResults,
		reset,
		submit,
		failedResults,
		successResults,
		canSubmit,
		invalidEmailsList,
	} = useInviteMembers({
		onSuccess,
		onPartialSuccess,
		onAllFailed,
	});

	const getValidationErrorMessage = (): string => {
		if (hasInvalidEmails && hasInvalidRoles) {
			return 'Please enter valid emails and select roles for team members';
		}
		if (hasInvalidEmails) {
			return `Please enter valid emails. Invalid emails: ${invalidEmailsList.join(', ')}`;
		}
		return 'Please select roles for team members';
	};

	const hasValidationErrors = hasInvalidEmails || hasInvalidRoles;
	const hasResults = inviteResults !== null;
	const hasFailures = failedResults.length > 0;
	const hasSuccesses = successResults.length > 0;

	return (
		<div className={cx(styles.inviteMembers, className)}>
			<div className={styles.table}>
				{showHeader && (
					<div style={{ marginBottom: '8px' }}>
						<Typography.Text size="base" weight="semibold">
							Email Addresses
						</Typography.Text>
						<p
							style={{
								color: 'var(--l3-foreground)',
								fontSize: '12px',
								marginTop: '2px',
								marginBottom: '8px',
							}}
						>
							Enter multiple email addresses separated by commas, semicolons, or new
							lines.
						</p>
					</div>
				)}

				<textarea
					rows={6}
					placeholder={emailPlaceholder}
					value={emailsText}
					onChange={(e): void => setEmailsText(e.target.value)}
					name="invite-emails-textarea"
					data-testid="invite-emails-textarea"
					style={{
						width: '100%',
						padding: '10px',
						borderRadius: '4px',
						backgroundColor: 'var(--l2-background, #141416)',
						color: 'var(--l1-foreground, #ffffff)',
						border: '1px solid var(--border-color, #27282e)',
						fontFamily: 'inherit',
						resize: 'vertical',
					}}
				/>

				<div style={{ marginTop: '16px', marginBottom: '8px' }}>
					<Typography.Text size="base" weight="semibold">
						Select Roles for these members
					</Typography.Text>
				</div>

				<div style={{ width: '100%' }}>
					<RolesSelect
						mode="multiple"
						value={globalRoleIds}
						onChange={(roleIds): void => setGlobalRoleIds(roleIds)}
						placeholder="Select roles for all listed users"
						id="invite-roles-global"
					/>
				</div>
			</div>

			{hasValidationErrors && (
				<Callout
					type="error"
					size="small"
					showIcon
					icon={<CircleAlert size={12} />}
					className={styles.callout}
					data-testid="invite-validation-error"
				>
					{getValidationErrorMessage()}
				</Callout>
			)}

			{hasResults && hasFailures && (
				<Callout
					type="error"
					size="small"
					showIcon
					icon={<CircleAlert size={12} />}
					className={styles.callout}
					data-testid="invite-api-error"
				>
					<div className={styles.results}>
						{hasSuccesses && (
							<Typography.Text size="small">
								{successResults.length} invite(s) sent successfully.
							</Typography.Text>
						)}
						<Typography.Text size="small">
							{failedResults.length} invite(s) failed:
						</Typography.Text>
						<ul className={styles.resultsList}>
							{failedResults.map((result) => (
								<li key={result.email}>
									<Typography.Text size="small">
										{result.email}: {result.error}
									</Typography.Text>
								</li>
							))}
						</ul>
					</div>
				</Callout>
			)}

			{hasResults && !hasFailures && hasSuccesses && (
				<Callout
					type="success"
					size="small"
					showIcon
					className={styles.callout}
					data-testid="invite-success"
				>
					<Typography.Text size="small">
						{successResults.length} invite(s) sent successfully!
					</Typography.Text>
				</Callout>
			)}

			{renderFooter?.({
				submit,
				reset,
				canSubmit,
				isSubmitting,
				touchedCount: emailsText.trim() ? 1 : 0,
			})}
		</div>
	);
}

export default InviteMembers;
