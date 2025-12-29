class RlsRequest < ApplicationRecord
  belongs_to :raised_by, class_name: 'User', foreign_key: 'raised_by_id', optional: true
  belongs_to :request_received_by, class_name: 'User', foreign_key: 'request_received_by_id', optional: true
  belongs_to :request_verified_by, class_name: 'User', foreign_key: 'request_verified_by_id', optional: true
  belongs_to :tested_by, class_name: 'User', foreign_key: 'tested_by_id', optional: true
  belongs_to :approved_by, class_name: 'User', foreign_key: 'approved_by_id', optional: true
  belongs_to :part, optional: true
  
  validates :rls_number, presence: true, uniqueness: true
  
  before_validation :generate_rls_number, on: :create
  
  enum disposition_status: { pending: 0, accepted: 1, rejected: 2 }
  enum sample_disposition: { scrap: 0, returned: 1 }, _prefix: :disposition
  enum test_report: { by_sap: 0, separate_report: 1 }
  enum reported_in: { sap: 0, report: 1 }
  enum sample_retention: { return: 0, scrap: 1 }, _prefix: :retention
  enum decision_rule: { rule_1: 0, rule_2: 1 }
  
  private
  
  def generate_rls_number
    return if rls_number.present?
    
    loop do
      self.rls_number = "RLS-#{Time.current.strftime('%Y%m%d')}-#{SecureRandom.alphanumeric(6).upcase}"
      break unless RlsRequest.exists?(rls_number: rls_number)
    end
  end
end

