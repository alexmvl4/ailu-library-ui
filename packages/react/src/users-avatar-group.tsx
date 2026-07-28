import * as React from 'react';
import { Avatar, AvatarGroup, type AvatarSize } from './avatar';
import { Tooltip } from './tooltip';
import { cn } from './cn';

export interface AvatarUser {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface UsersAvatarGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  users: readonly AvatarUser[];
  /** Máximo visible; el resto se resume en un contador. */
  max?: number;
  size?: AvatarSize;
  /** Muestra el nombre al pasar el cursor. */
  showTooltip?: boolean;
  onSelect?: (user: AvatarUser) => void;
}

const iniciales = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');

/**
 * Grupo de avatares de usuarios, con nombre en tooltip.
 *
 * Frente a `Avatar.Group` —que agrupa nodos sueltos— éste parte de datos:
 * recibe la lista de usuarios y resuelve iniciales, tooltip y contador.
 */
export const UsersAvatarGroup = React.forwardRef<HTMLDivElement, UsersAvatarGroupProps>(
  ({ className, users, max = 4, size = 'sm', showTooltip = true, onSelect, ...props }, ref) => (
    <div ref={ref} className={cn('users-avatar-group', className)} {...props}>
      <AvatarGroup max={max} size={size}>
        {users.map((user) => {
          const avatar = (
            <Avatar
              key={user.id}
              src={user.avatarUrl}
              alt={user.name}
              fallback={iniciales(user.name)}
              size={size}
              isPressable={!!onSelect}
              onPress={onSelect ? () => onSelect(user) : undefined}
            />
          );
          // Sin tooltip el nombre sigue disponible en el `alt` del avatar, así
          // que la información no se pierde al desactivarlo.
          return showTooltip ? (
            <Tooltip key={user.id} content={user.name}>
              {avatar}
            </Tooltip>
          ) : (
            avatar
          );
        })}
      </AvatarGroup>
    </div>
  ),
);
UsersAvatarGroup.displayName = 'UsersAvatarGroup';
