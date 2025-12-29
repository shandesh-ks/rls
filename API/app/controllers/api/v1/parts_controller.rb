class Api::V1::PartsController < ApplicationController
  def index
    query = params[:q] || ''
    @parts = Part.where("part_number LIKE ?", "#{query}%").limit(50)
    render json: @parts
  end
  
  def create
    @part = Part.new(part_params)
    
    if @part.save
      render json: @part, status: :created
    else
      render json: { errors: @part.errors.full_messages }, status: :unprocessable_entity
    end
  end
  
  private
  
  def part_params
    params.require(:part).permit(:part_number, :part_name)
  end
end

