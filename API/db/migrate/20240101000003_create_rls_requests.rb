class CreateRlsRequests < ActiveRecord::Migration[7.0]
  def change
    create_table :rls_requests do |t|
      t.string :rls_number, null: false, index: { unique: true }
      t.date :raised_date
      
      # Part Details
      t.references :part, foreign_key: true
      
      # Supplier Details
      t.boolean :supplier_option # true = Yes, false = No
      t.string :tier_1
      t.string :tier_2
      t.text :supplier_details
      
      # Sample Details
      t.text :specification
      t.integer :quantity
      t.text :remarks
      
      # Request for Analysis (stored as JSON or text)
      t.boolean :hardness_test, default: false
      t.boolean :chemical_test, default: false
      t.boolean :microstructure, default: false
      t.boolean :surface_treatment, default: false
      t.boolean :plastics_rubber, default: false
      t.boolean :others, default: false
      
      # Test options (stored as JSON)
      t.text :hardness_test_options
      t.text :chemical_test_options
      t.text :microstructure_options
      t.text :surface_treatment_options
      t.text :plastics_rubber_options
      t.text :others_options
      
      # Additional IQC Options
      t.boolean :statement_of_conformity_required
      t.integer :decision_rule # enum: rule_1, rule_2
      t.integer :sample_retention # enum: return, scrap
      t.integer :test_report # enum: by_sap, separate_report
      
      # IQC Submission Details
      t.references :raised_by, foreign_key: { to_table: :users }
      t.string :department, default: 'IQC'
      t.string :signature
      t.datetime :submitted_at
      
      # Laboratory Processing Section
      t.references :request_received_by, foreign_key: { to_table: :users }
      t.datetime :request_received_date
      t.boolean :nabl_scope_covered
      t.boolean :test_feasibility
      t.text :parameters_to_test
      t.string :assigned_to
      t.text :remarks_assigned_to
      t.references :request_verified_by, foreign_key: { to_table: :users }
      t.text :observation
      t.integer :disposition_status, default: 0 # enum: pending, accepted, rejected
      t.references :tested_by, foreign_key: { to_table: :users }
      t.references :approved_by, foreign_key: { to_table: :users }
      t.integer :reported_in # enum: sap, report
      t.integer :sample_disposition # enum: scrap, returned
      
      t.timestamps
    end
  end
end

