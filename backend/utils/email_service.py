"""
Email service for sending notifications and alerts
"""
from flask_mail import Message
from extensions import mail
from flask import render_template_string


def send_welcome_email(user_email, user_name):
    """Send welcome email to new user"""
    subject = "Welcome to Grievance Redressal System"
    html_body = f"""
    <html>
        <body style="font-family: Arial, sans-serif; color: #333;">
            <div style="max-width: 600px; margin: 0 auto;">
                <h1 style="color: #14b8a6;">Welcome to Grievance Redressal System</h1>
                <p>Hi {user_name},</p>
                <p>Thank you for registering with our AI-Powered Grievance Redressal System.</p>
                <p>You can now:</p>
                <ul>
                    <li>Submit detailed grievances and petitions</li>
                    <li>Track the status of your submissions in real-time</li>
                    <li>Receive updates via email notifications</li>
                    <li>View AI-powered analysis of your petitions</li>
                </ul>
                <p><strong>Getting Started:</strong></p>
                <ol>
                    <li>Log in to your account</li>
                    <li>Click "Submit Petition" to lodge a grievance</li>
                    <li>Our AI will automatically categorize and prioritize your petition</li>
                    <li>Track the progress through our dashboard</li>
                </ol>
                <p>If you have any questions, please contact our support team.</p>
                <p style="margin-top: 30px; border-top: 1px solid #ccc; padding-top: 20px; font-size: 12px; color: #666;">
                    <strong>Grievance Redressal System</strong><br>
                    This is an automated message. Please do not reply to this email.
                </p>
            </div>
        </body>
    </html>
    """
    
    try:
        msg = Message(
            subject=subject,
            recipients=[user_email],
            html=html_body
        )
        mail.send(msg)
        return True
    except Exception as e:
        print(f"Error sending welcome email: {str(e)}")
        return False


def send_petition_confirmation_email(user_email, user_name, petition_id, category, department_name):
    """Send petition submission confirmation email"""
    subject = f"Petition #{petition_id} - Submission Confirmed"
    html_body = f"""
    <html>
        <body style="font-family: Arial, sans-serif; color: #333;">
            <div style="max-width: 600px; margin: 0 auto;">
                <h1 style="color: #14b8a6;">Petition Submitted Successfully</h1>
                <p>Hi {user_name},</p>
                <p>Your petition has been successfully submitted to our system.</p>
                
                <div style="background-color: #f0f9f9; padding: 20px; border-left: 4px solid #14b8a6; margin: 20px 0;">
                    <p><strong>Petition ID:</strong> {petition_id}</p>
                    <p><strong>Category:</strong> {category}</p>
                    <p><strong>Assigned Department:</strong> {department_name}</p>
                    <p><strong>Status:</strong> Received</p>
                </div>
                
                <p><strong>What happens next?</strong></p>
                <ol>
                    <li>Our AI system analyzes your petition for urgency and classification</li>
                    <li>The relevant department is notified immediately</li>
                    <li>You will receive updates as your petition is processed</li>
                    <li>You can track the progress anytime using your petition ID</li>
                </ol>
                
                <p><strong>Track Your Petition:</strong></p>
                <p>Visit the tracking page and enter your Petition ID: <strong>{petition_id}</strong></p>
                
                <p style="margin-top: 30px; border-top: 1px solid #ccc; padding-top: 20px; font-size: 12px; color: #666;">
                    <strong>Grievance Redressal System</strong><br>
                    This is an automated message. Please do not reply to this email.
                </p>
            </div>
        </body>
    </html>
    """
    
    try:
        msg = Message(
            subject=subject,
            recipients=[user_email],
            html=html_body
        )
        mail.send(msg)
        return True
    except Exception as e:
        print(f"Error sending confirmation email: {str(e)}")
        return False


def send_status_update_email(user_email, user_name, petition_id, new_status, comment, officer_name):
    """Send petition status update email to citizen"""
    status_labels = {
        'received': 'Received',
        'in_process': 'In Process',
        'resolved': 'Resolved'
    }
    
    status_colors = {
        'received': '#9CA3AF',
        'in_process': '#F59E0B',
        'resolved': '#10B981'
    }
    
    status_label = status_labels.get(new_status, new_status)
    status_color = status_colors.get(new_status, '#14b8a6')
    
    subject = f"Update on Petition #{petition_id} - Status: {status_label}"
    html_body = f"""
    <html>
        <body style="font-family: Arial, sans-serif; color: #333;">
            <div style="max-width: 600px; margin: 0 auto;">
                <h1 style="color: #14b8a6;">Petition Status Update</h1>
                <p>Hi {user_name},</p>
                <p>There is an important update on your petition.</p>
                
                <div style="background-color: #f0f9f9; padding: 20px; border-left: 4px solid {status_color}; margin: 20px 0;">
                    <p><strong>Petition ID:</strong> {petition_id}</p>
                    <p><strong>New Status:</strong> <span style="color: {status_color}; font-weight: bold;">{status_label}</span></p>
                    <p><strong>Updated By:</strong> {officer_name}</p>
                </div>
                
                <p><strong>Department Comment:</strong></p>
                <div style="background-color: #f3f4f6; padding: 15px; border-radius: 4px; margin: 15px 0;">
                    <p>{comment}</p>
                </div>
                
                <p><strong>Next Steps:</strong></p>
                <p>You can check the detailed timeline of your petition on our tracking page. Visit our website to view more details.</p>
                
                <p style="margin-top: 30px; border-top: 1px solid #ccc; padding-top: 20px; font-size: 12px; color: #666;">
                    <strong>Grievance Redressal System</strong><br>
                    This is an automated message. Please do not reply to this email.
                </p>
            </div>
        </body>
    </html>
    """
    
    try:
        msg = Message(
            subject=subject,
            recipients=[user_email],
            html=html_body
        )
        mail.send(msg)
        return True
    except Exception as e:
        print(f"Error sending status update email: {str(e)}")
        return False


def send_petition_resolved_email(user_email, user_name, petition_id, resolution_summary):
    """Send petition resolved notification email"""
    subject = f"Petition #{petition_id} - RESOLVED"
    html_body = f"""
    <html>
        <body style="font-family: Arial, sans-serif; color: #333;">
            <div style="max-width: 600px; margin: 0 auto;">
                <h1 style="color: #10B981;">🎉 Your Petition Has Been Resolved!</h1>
                <p>Hi {user_name},</p>
                <p>We're pleased to inform you that your petition has been successfully resolved.</p>
                
                <div style="background-color: #ecfdf5; padding: 20px; border-left: 4px solid #10B981; margin: 20px 0;">
                    <p><strong>Petition ID:</strong> {petition_id}</p>
                    <p><strong>Status:</strong> <span style="color: #10B981; font-weight: bold;">RESOLVED</span></p>
                </div>
                
                <p><strong>Resolution Summary:</strong></p>
                <div style="background-color: #f3f4f6; padding: 15px; border-radius: 4px; margin: 15px 0;">
                    <p>{resolution_summary}</p>
                </div>
                
                <p>Thank you for bringing this matter to our attention. Your feedback helps us improve our services.</p>
                
                <p style="margin-top: 30px; border-top: 1px solid #ccc; padding-top: 20px; font-size: 12px; color: #666;">
                    <strong>Grievance Redressal System</strong><br>
                    This is an automated message. Please do not reply to this email.
                </p>
            </div>
        </body>
    </html>
    """
    
    try:
        msg = Message(
            subject=subject,
            recipients=[user_email],
            html=html_body
        )
        mail.send(msg)
        return True
    except Exception as e:
        print(f"Error sending resolved email: {str(e)}")
        return False
