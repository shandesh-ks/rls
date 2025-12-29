class Part < ApplicationRecord
  validates :part_number, presence: true, uniqueness: true
  validates :part_name, presence: true
  
  has_many :rls_requests
end

