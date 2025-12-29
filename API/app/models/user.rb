class User < ApplicationRecord
  has_secure_password
  
  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :first_name, presence: true
  validates :last_name, presence: true
  validates :department, presence: true, inclusion: { in: ['IQC', 'Materials Laboratory'] }
  
  has_many :rls_requests, foreign_key: 'raised_by_id', dependent: :nullify
  has_many :lab_processed_requests, class_name: 'RlsRequest', foreign_key: 'request_received_by_id', dependent: :nullify
  
  def full_name
    "#{first_name} #{last_name}"
  end
end

