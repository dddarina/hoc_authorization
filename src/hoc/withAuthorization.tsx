import React, { ComponentType } from 'react';
import { WithAuthorizationProps } from '../types';
import AccessDenied from '../components/AccessDenied/AccessDenied';

export interface WithAuthorizationOptions {
  showDetails?: boolean;
  customDeniedComponent?: ComponentType<{
    requiredRoles: string[];
    userRoles?: string[];
  }>;
  loadingComponent?: ComponentType;
  requiredAllRoles?: boolean;
}

const checkUserRoles = (
  userRoles: string[],
  requiredRoles: string[],
  requireAll: boolean = false
): boolean => {
  if (!userRoles || userRoles.length === 0) {
    return false;
  }
  
  if (requireAll) {
    return requiredRoles.every(role => userRoles.includes(role));
  } else {
    return requiredRoles.some(role => userRoles.includes(role));
  }
};


export const withAuthorization = <P extends object>(
  WrappedComponent: ComponentType<P & WithAuthorizationProps>,
  allowedRoles: string[],
  options: WithAuthorizationOptions = {}
): ComponentType<P & WithAuthorizationProps> => {
  const {
    showDetails = true,
    customDeniedComponent: CustomDeniedComponent,
    loadingComponent: LoadingComponent,
    requiredAllRoles = false,
  } = options;

  const WithAuthorization: React.FC<P & WithAuthorizationProps> = (props) => {
    const { currentUser, ...restProps } = props;
    
    if (LoadingComponent && currentUser === undefined) {
      return <LoadingComponent />;
    }
    
    const isAuthorized = currentUser 
      ? checkUserRoles(currentUser.roles, allowedRoles, requiredAllRoles)
      : false;
    
    if (isAuthorized) {
      return <WrappedComponent {...restProps as P} currentUser={currentUser} />;
    }
    
    if (CustomDeniedComponent) {
      return (
        <CustomDeniedComponent 
          requiredRoles={allowedRoles}
          userRoles={currentUser?.roles}
        />
      );
    }
    
    return (
      <AccessDenied
        message="У вас нет прав для просмотра этого раздела."
        requiredRoles={allowedRoles}
        userRoles={currentUser?.roles}
        showDetails={showDetails}
      />
    );
  };
  
  const wrappedComponentName = WrappedComponent.displayName || WrappedComponent.name || 'Component';
  WithAuthorization.displayName = `withAuthorization(${wrappedComponentName})`;
  
  return WithAuthorization;
};

export const createWithAuthorization = (options: WithAuthorizationOptions = {}) => {
  return <P extends object>(
    WrappedComponent: ComponentType<P & WithAuthorizationProps>,
    allowedRoles: string[]
  ) => {
    return withAuthorization(WrappedComponent, allowedRoles, options);
  };
};

export default withAuthorization;