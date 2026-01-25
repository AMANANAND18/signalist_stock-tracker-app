"use client"

import * as React from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar"

import { cn } from "@/lib/utils"

/**
 * Renders the avatar root container with default styling and forwards all props to the underlying Radix Avatar root.
 *
 * @returns The Avatar root element with default and provided `className` values composed and other props forwarded.
 */
function Avatar({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn(
        "relative flex size-8 shrink-0 overflow-hidden rounded-full",
        className
      )}
      {...props}
    />
  )
}

/**
 * Renders the avatar image element used inside the Avatar container.
 *
 * @param className - Additional CSS classes to merge with the image's default classes
 * @returns The Avatar image element with merged classes and forwarded props
 */
function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full", className)}
      {...props}
    />
  )
}

/**
 * Renders the avatar fallback element shown when the avatar image is not available.
 *
 * Merges the provided `className` with default fallback styles and sets a `data-slot="avatar-fallback"` attribute.
 *
 * @param className - Optional additional CSS class names to apply to the fallback element
 * @returns The AvatarPrimitive.Fallback element configured for use as avatar fallback content
 */
function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "bg-muted flex size-full items-center justify-center rounded-full",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback }