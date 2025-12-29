Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      post 'auth/signup', to: 'auth#signup'
      post 'auth/login', to: 'auth#login'
      
      resources :users, only: [:index]
      
      resources :rls_requests do
        collection do
          get 'search'
          get 'my_requests'
          get 'incoming_requests'
        end
        member do
          patch 'update_lab_section'
        end
      end
      
      resources :parts, only: [:index, :create]
    end
  end
end

