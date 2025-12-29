class Api::V1::UsersController < ApplicationController
  def index
    @users = User.all
      render json: @users.as_json(only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name])
  end
end

