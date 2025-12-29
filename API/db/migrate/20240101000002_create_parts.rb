class CreateParts < ActiveRecord::Migration[7.0]
  def change
    create_table :parts do |t|
      t.string :part_number, null: false
      t.string :part_name, null: false
      
      t.timestamps
    end
    
    add_index :parts, :part_number, unique: true
  end
end

