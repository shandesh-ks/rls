# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[7.0].define(version: 2024_01_01_000003) do
  create_table "parts", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.string "part_number", null: false
    t.string "part_name", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["part_number"], name: "index_parts_on_part_number", unique: true
  end

  create_table "rls_requests", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.string "rls_number", null: false
    t.date "raised_date"
    t.bigint "part_id"
    t.boolean "supplier_option"
    t.string "tier_1"
    t.string "tier_2"
    t.text "supplier_details"
    t.text "specification"
    t.integer "quantity"
    t.text "remarks"
    t.boolean "hardness_test", default: false
    t.boolean "chemical_test", default: false
    t.boolean "microstructure", default: false
    t.boolean "surface_treatment", default: false
    t.boolean "plastics_rubber", default: false
    t.boolean "others", default: false
    t.text "hardness_test_options"
    t.text "chemical_test_options"
    t.text "microstructure_options"
    t.text "surface_treatment_options"
    t.text "plastics_rubber_options"
    t.text "others_options"
    t.boolean "statement_of_conformity_required"
    t.integer "decision_rule"
    t.integer "sample_retention"
    t.integer "test_report"
    t.bigint "raised_by_id"
    t.string "department", default: "IQC"
    t.string "signature"
    t.datetime "submitted_at"
    t.bigint "request_received_by_id"
    t.datetime "request_received_date"
    t.boolean "nabl_scope_covered"
    t.boolean "test_feasibility"
    t.text "parameters_to_test"
    t.string "assigned_to"
    t.text "remarks_assigned_to"
    t.bigint "request_verified_by_id"
    t.text "observation"
    t.integer "disposition_status", default: 0
    t.bigint "tested_by_id"
    t.bigint "approved_by_id"
    t.integer "reported_in"
    t.integer "sample_disposition"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["approved_by_id"], name: "index_rls_requests_on_approved_by_id"
    t.index ["part_id"], name: "index_rls_requests_on_part_id"
    t.index ["raised_by_id"], name: "index_rls_requests_on_raised_by_id"
    t.index ["request_received_by_id"], name: "index_rls_requests_on_request_received_by_id"
    t.index ["request_verified_by_id"], name: "index_rls_requests_on_request_verified_by_id"
    t.index ["rls_number"], name: "index_rls_requests_on_rls_number", unique: true
    t.index ["tested_by_id"], name: "index_rls_requests_on_tested_by_id"
  end

  create_table "users", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.string "first_name", null: false
    t.string "last_name", null: false
    t.string "email", null: false
    t.string "password_digest", null: false
    t.string "department", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["email"], name: "index_users_on_email", unique: true
  end

  add_foreign_key "rls_requests", "parts"
  add_foreign_key "rls_requests", "users", column: "approved_by_id"
  add_foreign_key "rls_requests", "users", column: "raised_by_id"
  add_foreign_key "rls_requests", "users", column: "request_received_by_id"
  add_foreign_key "rls_requests", "users", column: "request_verified_by_id"
  add_foreign_key "rls_requests", "users", column: "tested_by_id"
end
