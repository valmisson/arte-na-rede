import { useAppContext } from './useAppContext'
import { profiles, defaultProfile } from '../data/profiles'

export function useProfile() {
  const { profileId, setProfileId } = useAppContext()
  const profile = profiles.find((p) => p.id === profileId) ?? defaultProfile
  return { profileId, setProfileId, profile, hasChosen: profileId !== null }
}
