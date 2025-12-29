class Api::V1::RlsRequestsController < ApplicationController
  before_action :set_rls_request, only: [:show, :update, :update_lab_section]
  
  def index
    if current_user.department == 'IQC'
      @rls_requests = RlsRequest.where(raised_by_id: current_user.id)
    else
      @rls_requests = RlsRequest.all
    end
    
    render json: @rls_requests.as_json(
      include: {
        raised_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
        part: { only: [:id, :part_number, :part_name] },
        request_received_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
        request_verified_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
        tested_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
        approved_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] }
      }
    )
  end
  
  def show
    # Debug: log what we're returning
    Rails.logger.debug "Returning RLS request #{@rls_request.id}:"
    Rails.logger.debug "  hardness_test: #{@rls_request.hardness_test}"
    Rails.logger.debug "  hardness_test_options: #{@rls_request.hardness_test_options}"
    Rails.logger.debug "  chemical_test: #{@rls_request.chemical_test}"
    Rails.logger.debug "  chemical_test_options: #{@rls_request.chemical_test_options}"
    Rails.logger.debug "  plastics_rubber: #{@rls_request.plastics_rubber}"
    Rails.logger.debug "  plastics_rubber_options: #{@rls_request.plastics_rubber_options}"
    
    render json: @rls_request.as_json(
      include: {
        raised_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
        part: { only: [:id, :part_number, :part_name] },
        request_received_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
        request_verified_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
        tested_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
        approved_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] }
      }
    )
  end
  
  def create
    authorize_iqc_only
    
    @rls_request = RlsRequest.new(rls_request_params)
    @rls_request.raised_by = current_user
    @rls_request.raised_date = Time.current
    
    # Debug: log the test options being saved
    Rails.logger.debug "Test options being saved:"
    Rails.logger.debug "  hardness_test_options: #{@rls_request.hardness_test_options}"
    Rails.logger.debug "  chemical_test_options: #{@rls_request.chemical_test_options}"
    Rails.logger.debug "  plastics_rubber_options: #{@rls_request.plastics_rubber_options}"
    
    if @rls_request.save
      # Notify Materials Laboratory team
      notify_lab_team(@rls_request)
      
      render json: @rls_request.as_json(
        include: {
          raised_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
          part: { only: [:id, :part_number, :part_name] }
        }
      ), status: :created
    else
      render json: { errors: @rls_request.errors.full_messages }, status: :unprocessable_entity
    end
  end
  
  def update
    authorize_iqc_only
    
    if @rls_request.update(rls_request_params)
      render json: @rls_request.as_json(
        include: {
          raised_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
          part: { only: [:id, :part_number, :part_name] }
        }
      )
    else
      render json: { errors: @rls_request.errors.full_messages }, status: :unprocessable_entity
    end
  end
  
  def update_lab_section
    authorize_lab_only
    
    if @rls_request.update(lab_section_params)
      render json: @rls_request.as_json(
        include: {
          raised_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
          part: { only: [:id, :part_number, :part_name] },
          request_received_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
          request_verified_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
          tested_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
          approved_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] }
        }
      )
    else
      render json: { errors: @rls_request.errors.full_messages }, status: :unprocessable_entity
    end
  end
  
  def search
    rls_number = params[:rls_number]
    @rls_request = RlsRequest.find_by(rls_number: rls_number)
    
    if @rls_request
      render json: @rls_request.as_json(
        include: {
          raised_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
          part: { only: [:id, :part_number, :part_name] },
          request_received_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
          request_verified_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
          tested_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
          approved_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] }
        }
      )
    else
      render json: { error: 'RLS request not found' }, status: :not_found
    end
  end
  
  def my_requests
    authorize_iqc_only
    
    @rls_requests = RlsRequest.where(raised_by_id: current_user.id).order(created_at: :desc)
    render json: @rls_requests.as_json(
      include: {
        raised_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
        part: { only: [:id, :part_number, :part_name] }
      }
    )
  end
  
  def incoming_requests
    authorize_lab_only
    
    @rls_requests = RlsRequest.where.not(raised_by_id: nil).order(created_at: :desc)
    render json: @rls_requests.as_json(
      include: {
        raised_by: { only: [:id, :first_name, :last_name, :email, :department], methods: [:full_name] },
        part: { only: [:id, :part_number, :part_name] }
      }
    )
  end
  
  private
  
  def set_rls_request
    @rls_request = RlsRequest.find(params[:id])
  end
  
  def rls_request_params
    params.require(:rls_request).permit(
      :part_id, :supplier_option, :tier_1, :tier_2, :supplier_details,
      :specification, :quantity, :remarks,
      :hardness_test, :chemical_test, :microstructure, :surface_treatment,
      :plastics_rubber, :others, :hardness_test_options, :chemical_test_options,
      :microstructure_options, :surface_treatment_options, :plastics_rubber_options,
      :others_options,
      :statement_of_conformity_required, :decision_rule, :sample_retention, :test_report
    )
  end
  
  def lab_section_params
    params.require(:rls_request).permit(
      :request_received_by_id, :request_received_date,
      :nabl_scope_covered, :test_feasibility, :parameters_to_test,
      :assigned_to, :remarks_assigned_to, :request_verified_by_id,
      :observation, :disposition_status, :tested_by_id, :approved_by_id,
      :reported_in, :sample_disposition
    )
  end
  
  def authorize_iqc_only
    unless current_user.department == 'IQC'
      render json: { error: 'Access denied' }, status: :forbidden
    end
  end
  
  def authorize_lab_only
    unless current_user.department == 'Materials Laboratory'
      render json: { error: 'Access denied' }, status: :forbidden
    end
  end
  
  def notify_lab_team(rls_request)
    # In a real application, you would send an email here
    # For now, we'll just log it or use a notification system
    lab_users = User.where(department: 'Materials Laboratory')
    # TODO: Implement email notification or in-app notification system
  end
end

